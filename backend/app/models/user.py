from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt

db = SQLAlchemy()
bcrypt = Bcrypt()

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(100), nullable=True)
    company = db.Column(db.String(100), nullable=True)
    role = db.Column(db.String(50), default="Recruiter")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    screenings = db.relationship("ScreeningSession", backref="user", lazy=True, cascade="all, delete-orphan")

    def set_password(self, password):
        self.password_hash = bcrypt.generate_password_hash(password).decode("utf-8")

    def check_password(self, password):
        return bcrypt.check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id": self.id,
            "email": self.email,
            "full_name": self.full_name or self.email.split("@")[0].title(),
            "company": self.company or "Independent",
            "role": self.role,
            "created_at": self.created_at.isoformat()
        }
