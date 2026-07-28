import pytest
from app import create_app
from app.models import db, User

@pytest.fixture
def app():
    app = create_app()
    app.config.update({
        "TESTING": True,
        "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:",
        "JWT_SECRET_KEY": "test-jwt-secret-key"
    })

    with app.app_context():
        db.create_all()
        yield app
        db.session.remove()
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()

def test_register_and_login_flow(client):
    # 1. Register new user
    response = client.post("/api/auth/register", json={
        "email": "recruiter@screenai.io",
        "password": "SecurePassword123!",
        "full_name": "Sarah Connor",
        "company": "Tech Talent Corp"
    })
    assert response.status_code == 201
    data = response.get_json()
    assert "access_token" in data
    assert data["user"]["email"] == "recruiter@screenai.io"

    token = data["access_token"]

    # 2. Access protected route /api/auth/me
    me_resp = client.get("/api/auth/me", headers={
        "Authorization": f"Bearer {token}"
    })
    assert me_resp.status_code == 200
    assert me_resp.get_json()["user"]["full_name"] == "Sarah Connor"

    # 3. Test login with correct credentials
    login_resp = client.post("/api/auth/login", json={
        "email": "recruiter@screenai.io",
        "password": "SecurePassword123!"
    })
    assert login_resp.status_code == 200
    assert "access_token" in login_resp.get_json()

    # 4. Test login with invalid password
    bad_login = client.post("/api/auth/login", json={
        "email": "recruiter@screenai.io",
        "password": "WrongPassword"
    })
    assert bad_login.status_code == 401
