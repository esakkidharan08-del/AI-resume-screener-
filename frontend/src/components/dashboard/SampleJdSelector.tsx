import React from 'react';
import { Sparkles, Code2, Cpu, BarChart3 } from 'lucide-react';

interface SampleJd {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: any;
}

export const SAMPLE_JDS: SampleJd[] = [
  {
    id: 'fullstack',
    title: 'Senior Full Stack Engineer',
    category: 'Engineering',
    icon: Code2,
    description: `We are looking for a Senior Full Stack Engineer with 4+ years of experience building modern web applications.
Key Requirements:
- Expert in Python (Flask or Django), TypeScript, React, and REST APIs
- Hands-on experience with SQL databases (PostgreSQL/SQLite), Docker, and Git CI/CD
- Strong understanding of state management, unit testing (pytest/jest), and microservices architecture
- Bachelor's degree in Computer Science or equivalent experience.`
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning Engineer',
    category: 'Data Science',
    icon: Cpu,
    description: `Seeking an AI/ML Engineer to develop NLP and LLM-powered data pipelines.
Requirements:
- 3+ years experience with Python, PyTorch, TensorFlow, scikit-learn, and NLP models
- Proficiency in vector databases, prompt engineering, and RESTful web services
- Experience with Docker, AWS/GCP deployment, and data preprocessing
- Strong foundation in linear algebra and machine learning evaluation metrics.`
  },
  {
    id: 'product',
    title: 'Senior Technical Product Manager',
    category: 'Product',
    icon: BarChart3,
    description: `Looking for a Technical Product Manager to lead SaaS developer platform initiatives.
Requirements:
- 5+ years experience in product management for developer tools or cloud platforms
- Strong agile/scrum workflow experience using Jira, user research, and data metrics
- Ability to bridge business strategy with technical software engineering requirements
- Excellent written and verbal communication skills.`
  }
];

interface SampleJdSelectorProps {
  onSelect: (jd: SampleJd) => void;
}

export const SampleJdSelector: React.FC<SampleJdSelectorProps> = ({ onSelect }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          Or load a sample Job Description:
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {SAMPLE_JDS.map((jd) => {
          const Icon = jd.icon;
          return (
            <button
              key={jd.id}
              type="button"
              onClick={() => onSelect(jd)}
              className="p-3 rounded-xl bg-[var(--bg-surface)] hover:bg-indigo-500/10 border border-[var(--border-color)] hover:border-indigo-500/30 text-left transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[var(--text-heading)] group-hover:text-indigo-300 transition-colors line-clamp-1">
                  {jd.title}
                </span>
              </div>
              <span className="text-[10px] text-[var(--text-muted)] font-medium">{jd.category}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
