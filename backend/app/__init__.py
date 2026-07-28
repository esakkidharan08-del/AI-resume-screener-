import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from app.config import Config
from app.models import db, bcrypt

jwt = JWTManager()

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    db.init_app(app)
    bcrypt.init_app(app)
    jwt.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # JWT Error handlers
    @jwt.unauthorized_loader
    def unauthorized_response(callback):
        return jsonify({
            "error": "Authorization token missing or invalid.",
            "code": "token_missing"
        }), 401

    @jwt.expired_token_loader
    def expired_token_response(jwt_header, jwt_payload):
        return jsonify({
            "error": "Session expired. Please log in again.",
            "code": "token_expired"
        }), 401

    @jwt.invalid_token_loader
    def invalid_token_response(callback):
        return jsonify({
            "error": "Invalid authentication token.",
            "code": "token_invalid"
        }), 401

    # Register Blueprints
    from app.routes.auth import auth_bp
    from app.routes.screening import screening_bp
    from app.routes.user import user_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(screening_bp)
    app.register_blueprint(user_bp)

    # Create tables
    with app.app_context():
        os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)
        db.create_all()

    @app.route("/api/health", methods=["GET"])
    def health_check():
        return jsonify({"status": "online", "service": "ScreenAI Backend API"}), 200

    return app
