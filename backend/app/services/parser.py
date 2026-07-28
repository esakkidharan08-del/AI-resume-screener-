import os
import re
import PyPDF2
import docx

def parse_pdf(file_path: str) -> str:
    text = ""
    try:
        with open(file_path, "rb") as f:
            reader = PyPDF2.PdfReader(f)
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
    except Exception as e:
        print(f"Error reading PDF {file_path}: {e}")
    return text.strip()

def parse_docx(file_path: str) -> str:
    text = ""
    try:
        doc = docx.Document(file_path)
        for para in doc.paragraphs:
            text += para.text + "\n"
    except Exception as e:
        print(f"Error reading DOCX {file_path}: {e}")
    return text.strip()

def parse_txt(file_path: str) -> str:
    try:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            return f.read().strip()
    except Exception as e:
        print(f"Error reading TXT {file_path}: {e}")
        return ""

def extract_text_from_file(file_path: str) -> str:
    ext = file_path.rsplit(".", 1)[-1].lower() if "." in file_path else ""
    if ext == "pdf":
        return parse_pdf(file_path)
    elif ext == "docx":
        return parse_docx(file_path)
    elif ext in ("txt", "md"):
        return parse_txt(file_path)
    else:
        return parse_txt(file_path)

def extract_candidate_name(text: str, filename: str) -> str:
    """Infer candidate name from first few lines of text or filename."""
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    if lines:
        first_line = lines[0]
        # Check if first line looks like a person's name (2-4 words, alphabetic)
        if re.match(r"^[A-Z][a-zA-Z\.\'\-]{1,20}(\s+[A-Z][a-zA-Z\.\'\-]{1,20}){1,3}$", first_line):
            return first_line

    # Fallback to filename cleaning
    clean_fn = os.path.basename(filename)
    clean_fn = re.sub(r"\.(pdf|docx|txt)$", "", clean_fn, flags=re.IGNORECASE)
    clean_fn = re.sub(r"[-_]", " ", clean_fn)
    clean_fn = re.sub(r"(resume|cv)", "", clean_fn, flags=re.IGNORECASE).strip()
    if clean_fn and len(clean_fn) > 2:
        return clean_fn.title()

    return "Candidate " + clean_fn.title() if clean_fn else "Candidate Applicant"
