import os
from flask import Blueprint, request, jsonify, Response, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.utils import secure_filename
from app.models import db, User, ScreeningSession, CandidateResult
from app.services.parser import extract_text_from_file, extract_candidate_name
from app.services.scorer import evaluate_resume
from app.services.exporter import export_session_to_csv, export_session_to_json
from app.utils.validators import allowed_file

screening_bp = Blueprint("screening", __name__, url_prefix="/api/screening")

@screening_bp.route("/analyze", methods=["POST"])
@jwt_required()
def analyze_resumes():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User authentication error."}), 401

    job_title = request.form.get("job_title", "").strip()
    job_description = request.form.get("job_description", "").strip()

    if not job_title or not job_description:
        return jsonify({"error": "Job title and Job Description are required."}), 400

    uploaded_files = request.files.getlist("resumes")
    raw_texts = request.form.getlist("resume_texts")

    processed_candidates = []

    upload_folder = current_app.config["UPLOAD_FOLDER"]
    os.makedirs(upload_folder, exist_ok=True)

    # Process uploaded files
    for file in uploaded_files:
        if file and file.filename and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            temp_path = os.path.join(upload_folder, filename)
            file.save(temp_path)

            extracted_text = extract_text_from_file(temp_path)
            candidate_name = extract_candidate_name(extracted_text, filename)

            # Evaluate candidate against JD
            eval_result = evaluate_resume(extracted_text, job_description, candidate_name)
            eval_result["filename"] = filename
            eval_result["candidate_name"] = candidate_name
            processed_candidates.append(eval_result)

            # Clean up temp file
            try:
                os.remove(temp_path)
            except Exception:
                pass

    # Process any raw text resumes passed in request
    for idx, text in enumerate(raw_texts):
        if text and text.strip():
            candidate_name = extract_candidate_name(text, f"Candidate_{idx+1}.txt")
            eval_result = evaluate_resume(text, job_description, candidate_name)
            eval_result["filename"] = f"Candidate_{idx+1}.txt"
            eval_result["candidate_name"] = candidate_name
            processed_candidates.append(eval_result)

    if not processed_candidates:
        return jsonify({"error": "No valid resumes provided. Please upload PDF, DOCX, or TXT files."}), 400

    # Calculate overall session metrics
    scores = [c["fit_score"] for c in processed_candidates]
    top_score = max(scores) if scores else 0.0
    avg_score = sum(scores) / len(scores) if scores else 0.0

    session_title = f"{job_title} Screening ({len(processed_candidates)} Candidates)"

    try:
        session_record = ScreeningSession(
            user_id=user_id,
            title=session_title,
            job_title=job_title,
            job_description=job_description,
            candidate_count=len(processed_candidates),
            top_score=top_score,
            average_score=avg_score
        )
        db.session.add(session_record)
        db.session.flush()  # Get session_record.id

        for cand in processed_candidates:
            c_rec = CandidateResult(
                session_id=session_record.id,
                candidate_name=cand["candidate_name"],
                filename=cand["filename"],
                fit_score=cand["fit_score"],
                keyword_score=cand["keyword_score"],
                experience_score=cand["experience_score"],
                summary=cand["summary"]
            )
            c_rec.set_matching_skills(cand["matching_skills"])
            c_rec.set_missing_skills(cand["missing_skills"])
            c_rec.set_strengths(cand["strengths"])
            c_rec.set_red_flags(cand["red_flags"])
            db.session.add(c_rec)

        db.session.commit()
        return jsonify(session_record.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Failed to save screening session: {str(e)}"}), 500


@screening_bp.route("/history", methods=["GET"])
@jwt_required()
def get_history():
    user_id = int(get_jwt_identity())
    sessions = (
        ScreeningSession.query.filter_by(user_id=user_id)
        .order_by(ScreeningSession.created_at.desc())
        .all()
    )
    return jsonify([s.to_dict(include_candidates=True) for s in sessions]), 200


@screening_bp.route("/history/<int:session_id>", methods=["GET"])
@jwt_required()
def get_history_detail(session_id):
    user_id = int(get_jwt_identity())
    session = ScreeningSession.query.filter_by(id=session_id, user_id=user_id).first()
    if not session:
        return jsonify({"error": "Screening session not found."}), 404
    return jsonify(session.to_dict(include_candidates=True)), 200


@screening_bp.route("/history/<int:session_id>", methods=["DELETE"])
@jwt_required()
def delete_history(session_id):
    user_id = int(get_jwt_identity())
    session = ScreeningSession.query.filter_by(id=session_id, user_id=user_id).first()
    if not session:
        return jsonify({"error": "Screening session not found."}), 404

    try:
        db.session.delete(session)
        db.session.commit()
        return jsonify({"message": "Screening session deleted successfully."}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Failed to delete session: {str(e)}"}), 500


@screening_bp.route("/export", methods=["POST"])
@jwt_required()
def export_results():
    user_id = int(get_jwt_identity())
    data = request.get_json() or {}
    session_id = data.get("session_id")
    export_format = data.get("format", "csv").lower()

    if not session_id:
        return jsonify({"error": "session_id is required."}), 400

    session = ScreeningSession.query.filter_by(id=session_id, user_id=user_id).first()
    if not session:
        return jsonify({"error": "Screening session not found."}), 404

    session_dict = session.to_dict(include_candidates=True)

    if export_format == "json":
        json_content = export_session_to_json(session_dict)
        return Response(
            json_content,
            mimetype="application/json",
            headers={"Content-Disposition": f"attachment;filename=ScreenAI_Report_{session_id}.json"}
        )
    else:
        csv_content = export_session_to_csv(session_dict)
        return Response(
            csv_content,
            mimetype="text/csv",
            headers={"Content-Disposition": f"attachment;filename=ScreenAI_Report_{session_id}.csv"}
        )
