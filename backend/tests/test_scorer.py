import pytest
from app.services.scorer import evaluate_resume, extract_keywords_from_text, calculate_experience_score

def test_keyword_extraction():
    text = "We are seeking a Senior Python Engineer experienced with React, Docker, and PostgreSQL."
    keywords = extract_keywords_from_text(text)
    assert "python" in keywords
    assert "react" in keywords
    assert "docker" in keywords
    assert "postgresql" in keywords

def test_resume_evaluation_matching():
    jd = "Senior React Developer with 4+ years of experience in TypeScript, Tailwind, and Jest."
    matching_resume = "Alex Smith. 5 years experience as a Senior React Developer building web apps with TypeScript, Tailwind CSS, Jest, and GraphQL."
    
    result = evaluate_resume(matching_resume, jd, "Alex Smith")
    
    assert result["fit_score"] >= 65.0
    assert result["keyword_score"] >= 60.0
    assert result["experience_score"] >= 90.0
    assert "react" in [k.lower() for k in result["matching_skills"]]
    assert "alex smith" in result["summary"].lower()

def test_resume_evaluation_mismatch():
    jd = "Python Data Scientist with Machine Learning, PyTorch, and SQL experience."
    unrelated_resume = "Graphic Designer with 2 years of experience in Adobe Illustrator, Photoshop, and typography."

    result = evaluate_resume(unrelated_resume, jd, "Sam Taylor")

    assert result["fit_score"] < 50.0
    assert len(result["red_flags"]) > 0
