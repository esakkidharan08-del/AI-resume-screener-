# ScreenAI — AI-Powered Resume Screener

> Automate candidate resume screening with AI precision. Instantly score candidate fit, uncover skill gaps, and generate recruiter-ready reports.

![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Flask](https://img.shields.io/badge/Flask-3.0-000000)

🔗 **Live Demo:** [ai-resume-screener.vercel.app](https://ai-resume-screener-mocha.vercel.app/)

---

## Overview

ScreenAI is a full-stack web application that helps recruiters and hiring managers screen candidate resumes against job descriptions using a hybrid scoring engine — combining fast rule-based keyword/skill matching with AI-powered semantic analysis for ambiguous cases.

Built as a portfolio project to demonstrate full-stack development, authentication, hybrid AI system design, and production-quality UI/UX.

---

## Features

- 🔐 **User Authentication** — secure signup/login with JWT-based sessions and bcrypt password hashing
- 📄 **Multi-format Resume Parsing** — supports PDF, DOCX, and plain text input
- ⚡ **Hybrid Scoring Engine** — rule-based TF-IDF + keyword matching, with Claude AI escalation for borderline (40–70%) match cases
- 📊 **Ranked Candidate Dashboard** — sortable, filterable results with detailed score breakdowns
- 🔍 **Candidate Deep-Dive View** — matched skills, missing requirements, strengths, and AI-generated summaries
- 📈 **Persistent Screening History** — every session saved to your account, searchable
- 🌓 **Dark/Light Theme Toggle** — fully consistent across the entire app
- 📱 **Fully Responsive** — collapsible sidebar, mobile-first drawer navigation
- 📤 **CSV Export** — download ranked results for offline review
- 🎉 **Micro-interactions** — confetti celebration for top-tier candidate matches

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Tailwind CSS v4, Framer Motion, Vite |
| Backend | Flask, SQLAlchemy, Flask-JWT-Extended, Flask-Bcrypt |
| Resume Parsing | pdfplumber, python-docx |
| AI Matching | Anthropic Claude API (semantic escalation) |
| Database | SQLite (dev) — swappable to PostgreSQL for production |
| Deployment | Vercel (frontend), Render (backend) |

---

## Screenshots

<img width="1536" height="960" alt="landing page" src="https://github.com/user-attachments/assets/49a034c9-a2ce-4e6d-9694-081c19bd207e" />
<img width="1536" height="959" alt="detail" src="https://github.com/user-attachments/assets/78eccdc4-1ce7-408b-85b5-98499a7e3155" />
<img width="1536" height="960" alt="dashboard" src="https://github.com/user-attachments/assets/e97ee730-b4db-4058-9982-39363b11f7e6" />

---

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- (Optional) Anthropic API key for AI-powered semantic matching

### Backend Setup

```bash
cd backend
python -m venv venv
.\venv\Scripts\activate       # Windows
# source venv/bin/activate    # macOS/Linux

pip install -r requirements.txt
python run.py
```
Backend runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

### Environment Variables

**Backend** — create a `.env` file inside `backend/` (use `.env.example` as a template):

```env
ANTHROPIC_API_KEY=your_key_here
JWT_SECRET_KEY=your_random_secret_here
```

**Frontend** — create a `.env` file inside `frontend/` for local development:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Deployment

This project is deployed using:
- **Backend:** [Render](https://render.com) — Flask web service, root directory `backend`
- **Frontend:** [Vercel](https://vercel.com) — Vite/React app, root directory `frontend`, with `VITE_API_BASE_URL` pointing to the live Render backend URL

---

## How the Hybrid Scoring Works

1. **Rule-based first pass** — extracts skills, experience, and education using keyword and pattern matching; computes a fast baseline score
2. **AI escalation** — resumes landing in the 40–70% ambiguous zone are sent to Claude for deeper semantic evaluation, along with reasoning
3. **Unified fit score** — combines keyword coverage (45%), contextual similarity (35%), and experience match (20%) into a single 0–100 score
4. **Transparent labeling** — the UI shows whether a result was scored by rules or AI, so recruiters know how much to trust each number

---

## Project Structure

screen-ai/
├── backend/
│ ├── app/
│ │ ├── models/ # User, ScreeningHistory (SQLAlchemy models)
│ │ ├── routes/ # auth.py, screening.py, user.py
│ │ └── services/ # parser.py, scorer.py, exporter.py
│ ├── samples/ # Sample resumes & job descriptions
│ ├── tests/ # Unit tests
│ └── run.py # App entry point
│
└── frontend/
└── src/
├── components/
│ ├── auth/ # ProtectedRoute
│ ├── common/ # Badge, SkeletonLoader, Toast
│ ├── dashboard/ # CandidateCard, UploadZone, etc.
│ └── layout/ # Sidebar, Navbar, AppLayout
├── context/ # AuthContext, ThemeContext
├── hooks/ # useAuth, useTheme
├── pages/ # Landing, Login, Register, Dashboard, History, Settings
└── services/ # api.ts, authService.ts, screeningService.ts

---

## Roadmap

- [ ] PostgreSQL support for production persistence
- [ ] Google OAuth login
- [ ] Bulk resume upload (100+ resumes at once)
- [ ] Team/organization accounts for shared screening history

---

## License

This project is licensed under the MIT License.

---

## Author

Built by **Esakki Dharan**  
🔗 [GitHub](https://github.com/esakkidharan08-del)
