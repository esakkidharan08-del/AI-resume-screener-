import re
import math
from collections import Counter

# Try importing sklearn, but provide fallback if DLL or build is restricted
try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    from sklearn.metrics.pairwise import cosine_similarity
    SKLEARN_AVAILABLE = True
except Exception:
    SKLEARN_AVAILABLE = False

COMMON_SKILLS = [
    "python", "javascript", "typescript", "react", "next.js", "vue", "angular", "node.js", "express",
    "flask", "django", "fastapi", "sql", "postgresql", "mysql", "mongodb", "sqlite", "redis",
    "docker", "kubernetes", "aws", "gcp", "azure", "git", "ci/cd", "rest api", "graphql",
    "html", "css", "tailwind", "tailwind css", "bootstrap", "sass", "java", "c++", "c#", "go",
    "rust", "swift", "kotlin", "machine learning", "deep learning", "nlp", "llm", "pandas",
    "numpy", "scikit-learn", "tensorflow", "pytorch", "agile", "scrum", "jira", "unit testing",
    "pytest", "jest", "cypress", "system design", "microservices", "devops", "cloud", "security"
]

def preprocess_text(text: str) -> str:
    """Normalize text by lowering, stripping extra whitespace and special characters."""
    text = text.lower()
    text = re.sub(r"[^\w\s\+\#\/\.\-]", " ", text)
    return re.sub(r"\s+", " ", text).strip()

def pure_python_cosine_similarity(text1: str, text2: str) -> float:
    """Pure Python fallback for cosine similarity between two texts using word counts."""
    words1 = [w for w in preprocess_text(text1).split() if len(w) > 2]
    words2 = [w for w in preprocess_text(text2).split() if len(w) > 2]

    if not words1 or not words2:
        return 0.0

    vec1 = Counter(words1)
    vec2 = Counter(words2)

    intersection = set(vec1.keys()) & set(vec2.keys())
    numerator = sum([vec1[x] * vec2[x] for x in intersection])

    sum1 = sum([vec1[x]**2 for x in vec1.keys()])
    sum2 = sum([vec2[x]**2 for x in vec2.keys()])
    denominator = math.sqrt(sum1) * math.sqrt(sum2)

    if not denominator:
        return 0.0
    return float(numerator) / denominator

def extract_keywords_from_text(text: str) -> set:
    """Extract known technical skills and key terms from text."""
    normalized = preprocess_text(text)
    found_skills = set()

    for skill in COMMON_SKILLS:
        if skill in normalized:
            found_skills.add(skill)

    custom_keywords = re.findall(r"\b[A-Z][a-zA-Z0-9\+\#]{2,}\b", text)
    for kw in custom_keywords:
        kw_lower = kw.lower()
        if len(kw_lower) > 2 and kw_lower not in ["the", "and", "for", "with", "from"]:
            found_skills.add(kw_lower)

    return found_skills

def calculate_experience_score(resume_text: str, jd_text: str) -> float:
    """Estimate experience match score based on years of experience and level keywords."""
    jd_norm = jd_text.lower()
    res_norm = resume_text.lower()

    jd_years_match = re.search(r"(\d+)\+?\s*(?:years|yrs)", jd_norm)
    required_years = int(jd_years_match.group(1)) if jd_years_match else 2

    res_years_matches = re.findall(r"(\d+)\+?\s*(?:years|yrs)", res_norm)
    candidate_years = max([int(y) for y in res_years_matches]) if res_years_matches else 1

    if candidate_years >= required_years:
        exp_score = 100.0
    else:
        exp_score = max(40.0, (candidate_years / required_years) * 100.0)

    level_terms = ["senior", "lead", "architect", "principal", "manager", "director"]
    for term in level_terms:
        if term in jd_norm and term in res_norm:
            exp_score = min(100.0, exp_score + 10.0)

    return round(exp_score, 1)

def evaluate_resume(resume_text: str, jd_text: str, candidate_name: str = "Candidate") -> dict:
    """Core evaluation function returning candidate score and insights."""
    if not resume_text.strip() or not jd_text.strip():
        return {
            "fit_score": 0.0,
            "keyword_score": 0.0,
            "experience_score": 0.0,
            "matching_skills": [],
            "missing_skills": [],
            "strengths": ["Insufficient data provided"],
            "red_flags": ["Empty or unreadable resume text"],
            "summary": "Could not process resume content."
        }

    # 1. Similarity Calculation
    if SKLEARN_AVAILABLE:
        try:
            vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
            tfidf_matrix = vectorizer.fit_transform([jd_text, resume_text])
            similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
            tfidf_score = float(similarity * 100)
        except Exception:
            tfidf_score = pure_python_cosine_similarity(jd_text, resume_text) * 100
    else:
        tfidf_score = pure_python_cosine_similarity(jd_text, resume_text) * 100

    # 2. Keyword / Skill Coverage
    jd_keywords = extract_keywords_from_text(jd_text)
    res_keywords = extract_keywords_from_text(resume_text)

    if jd_keywords:
        matching_skills = sorted(list(jd_keywords.intersection(res_keywords)))
        missing_skills = sorted(list(jd_keywords - res_keywords))
        keyword_score = (len(matching_skills) / len(jd_keywords)) * 100.0
    else:
        matching_skills = sorted(list(res_keywords))[:8]
        missing_skills = []
        keyword_score = 70.0

    # 3. Experience Score
    experience_score = calculate_experience_score(resume_text, jd_text)

    # 4. Overall Fit Score
    fit_score = (keyword_score * 0.45) + (tfidf_score * 0.35) + (experience_score * 0.20)
    fit_score = min(100.0, max(10.0, round(fit_score, 1)))

    # 5. Generate Strengths & Red Flags
    strengths = []
    red_flags = []

    if len(matching_skills) >= 3:
        strengths.append(f"Matches key requirements: {', '.join(matching_skills[:3])}.")
    if tfidf_score > 40:
        strengths.append("Strong contextual relevance with job duties.")
    if experience_score >= 85:
        strengths.append("Meets required experience and seniority level.")

    if not strengths:
        strengths.append("Demonstrates transferable technical skills.")

    if missing_skills:
        red_flags.append(f"Missing requested skills: {', '.join(missing_skills[:3])}.")
    if experience_score < 60:
        red_flags.append("Below target years of experience.")
    if fit_score < 50:
        red_flags.append("Overall fit score indicates significant skill gaps.")

    # 6. Executive Summary
    if fit_score >= 80:
        recommendation = "Highly Recommended"
        tier = "Top Tier Candidate"
    elif fit_score >= 60:
        recommendation = "Recommended for Interview"
        tier = "Strong Contender"
    else:
        recommendation = "Review Carefully"
        tier = "Potential Match with Skill Gaps"

    summary = (
        f"{candidate_name} achieves a {fit_score:.1f}% fit score ({tier}). "
        f"Matches {len(matching_skills)} target skills including {', '.join(matching_skills[:3]) if matching_skills else 'general skills'}. "
        f"Status: {recommendation}."
    )

    return {
        "fit_score": fit_score,
        "keyword_score": round(keyword_score, 1),
        "experience_score": experience_score,
        "matching_skills": matching_skills,
        "missing_skills": missing_skills,
        "strengths": strengths,
        "red_flags": red_flags,
        "summary": summary
    }
