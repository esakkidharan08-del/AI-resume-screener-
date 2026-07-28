from datetime import datetime
import json
from .user import db

class ScreeningSession(db.Model):
    __tablename__ = "screening_sessions"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    title = db.Column(db.String(150), nullable=False)
    job_title = db.Column(db.String(100), nullable=False)
    job_description = db.Column(db.Text, nullable=False)
    candidate_count = db.Column(db.Integer, default=0)
    top_score = db.Column(db.Float, default=0.0)
    average_score = db.Column(db.Float, default=0.0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    candidates = db.relationship("CandidateResult", backref="session", lazy=True, cascade="all, delete-orphan")

    def to_dict(self, include_candidates=True):
        data = {
            "id": self.id,
            "user_id": self.user_id,
            "title": self.title,
            "job_title": self.job_title,
            "job_description": self.job_description,
            "candidate_count": self.candidate_count,
            "top_score": round(self.top_score, 1),
            "average_score": round(self.average_score, 1),
            "created_at": self.created_at.isoformat()
        }
        if include_candidates:
            data["candidates"] = [c.to_dict() for c in sorted(self.candidates, key=lambda x: x.fit_score, reverse=True)]
        return data


class CandidateResult(db.Model):
    __tablename__ = "candidate_results"

    id = db.Column(db.Integer, primary_key=True)
    session_id = db.Column(db.Integer, db.ForeignKey("screening_sessions.id"), nullable=False, index=True)
    candidate_name = db.Column(db.String(100), nullable=False)
    filename = db.Column(db.String(150), nullable=True)
    fit_score = db.Column(db.Float, nullable=False)
    keyword_score = db.Column(db.Float, nullable=False)
    experience_score = db.Column(db.Float, nullable=False)
    matching_skills = db.Column(db.Text, default="[]")  # JSON encoded list
    missing_skills = db.Column(db.Text, default="[]")   # JSON encoded list
    strengths = db.Column(db.Text, default="[]")        # JSON encoded list
    red_flags = db.Column(db.Text, default="[]")         # JSON encoded list
    summary = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_matching_skills(self, skills_list):
        self.matching_skills = json.dumps(skills_list or [])

    def get_matching_skills(self):
        try:
            return json.loads(self.matching_skills or "[]")
        except Exception:
            return []

    def set_missing_skills(self, skills_list):
        self.missing_skills = json.dumps(skills_list or [])

    def get_missing_skills(self):
        try:
            return json.loads(self.missing_skills or "[]")
        except Exception:
            return []

    def set_strengths(self, strengths_list):
        self.strengths = json.dumps(strengths_list or [])

    def get_strengths(self):
        try:
            return json.loads(self.strengths or "[]")
        except Exception:
            return []

    def set_red_flags(self, flags_list):
        self.red_flags = json.dumps(flags_list or [])

    def get_red_flags(self):
        try:
            return json.loads(self.red_flags or "[]")
        except Exception:
            return []

    def to_dict(self):
        return {
            "id": self.id,
            "session_id": self.session_id,
            "candidate_name": self.candidate_name,
            "filename": self.filename or "uploaded_resume.txt",
            "fit_score": round(self.fit_score, 1),
            "keyword_score": round(self.keyword_score, 1),
            "experience_score": round(self.experience_score, 1),
            "matching_skills": self.get_matching_skills(),
            "missing_skills": self.get_missing_skills(),
            "strengths": self.get_strengths(),
            "red_flags": self.get_red_flags(),
            "summary": self.summary or "No candidate summary available.",
            "created_at": self.created_at.isoformat()
        }
