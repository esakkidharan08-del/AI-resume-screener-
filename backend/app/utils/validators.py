import re

ALLOWED_EXTENSIONS = {"pdf", "docx", "txt"}

def is_valid_email(email: str) -> bool:
    if not email or not isinstance(email, str):
        return False
    pattern = r"^[\w\.-]+@[\w\.-]+\.\w+$"
    return bool(re.match(pattern, email.strip()))

def is_valid_password(password: str) -> bool:
    if not password or not isinstance(password, str):
        return False
    return len(password) >= 6

def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
