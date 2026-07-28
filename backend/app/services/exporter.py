import csv
import io
import json

def export_session_to_csv(session_dict: dict) -> str:
    """Export screening session and candidates to CSV string."""
    output = io.StringIO()
    writer = csv.writer(output)

    # Title & Metadata header
    writer.writerow(["ScreenAI - Candidate Screening Report"])
    writer.writerow(["Session Title", session_dict.get("title")])
    writer.writerow(["Job Title", session_dict.get("job_title")])
    writer.writerow(["Total Candidates", session_dict.get("candidate_count")])
    writer.writerow(["Top Score", f"{session_dict.get('top_score')}%"])
    writer.writerow(["Average Score", f"{session_dict.get('average_score')}%"])
    writer.writerow(["Screening Date", session_dict.get("created_at")])
    writer.writerow([])  # Blank row

    # Candidates Table
    writer.writerow([
        "Rank", "Candidate Name", "Filename", "Fit Score (%)", 
        "Keyword Match (%)", "Experience Score (%)", 
        "Matching Skills", "Missing Skills", "Summary"
    ])

    candidates = session_dict.get("candidates", [])
    for idx, c in enumerate(candidates, 1):
        writer.writerow([
            idx,
            c.get("candidate_name"),
            c.get("filename"),
            c.get("fit_score"),
            c.get("keyword_score"),
            c.get("experience_score"),
            ", ".join(c.get("matching_skills", [])),
            ", ".join(c.get("missing_skills", [])),
            c.get("summary")
        ])

    return output.getvalue()

def export_session_to_json(session_dict: dict) -> str:
    """Export screening session to pretty-printed JSON string."""
    return json.dumps(session_dict, indent=2)
