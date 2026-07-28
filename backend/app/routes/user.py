from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, User

user_bp = Blueprint("user", __name__, url_prefix="/api/user")

@user_bp.route("/profile", methods=["PUT"])
@jwt_required()
def update_profile():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found."}), 404

    data = request.get_json() or {}
    full_name = data.get("full_name")
    company = data.get("company")
    role = data.get("role")

    if full_name is not None:
        user.full_name = full_name.strip()
    if company is not None:
        user.company = company.strip()
    if role is not None:
        user.role = role.strip()

    try:
        db.session.commit()
        return jsonify({
            "message": "Profile updated successfully.",
            "user": user.to_dict()
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Failed to update profile: {str(e)}"}), 500
