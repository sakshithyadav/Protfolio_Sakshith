import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const featured = [
  {
    title: 'TripMate-Agentic-AI',
    tag: 'Agentic AI · Travel',
    description: 'Agentic AI-powered travel planning platform built with LangGraph, MCP, and FastAPI. Supervisor-driven multi-agent architecture for flight, hotel, weather, and budget planning with Human-in-the-Loop approval.',
    tech: ['Python', 'LangGraph', 'FastAPI', 'Groq', 'MCP', 'PostgreSQL'],
    link: 'https://github.com/sakshithyadav/TripMate-Agentic-AI',
    live: null,
    reel: null,
    status: 'In Progress',
  },
  {
    title: 'Enterprise-it-support-RAG-copilot',
    tag: 'Agentic RAG · IT Support',
    description: 'End-to-end Forward Deployed Engineer project turning a notebook Agentic RAG workflow into a deployable internal product using LangGraph, FastAPI, Pinecone, Groq, Tavily, and HTML/CSS/JS.',
    tech: ['LangGraph', 'FastAPI', 'Pinecone', 'Groq', 'Tavily', 'HTML/CSS/JS'],
    link: 'https://github.com/sakshithyadav/Enterprise-it-support-RAG-copilot',
    live: null,
    reel: null,
    status: null,
  },
  {
    title: 'RAG-book-assistant',
    tag: 'RAG · Local PDF',
    description: 'Chat with any PDF fully on your own machine. Upload a book, paper or report and get answers grounded only in that document. Built with Streamlit, LangChain, ChromaDB, and Ollama.',
    tech: ['Streamlit', 'LangChain', 'ChromaDB', 'Ollama', 'Python'],
    link: 'https://github.com/sakshithyadav/RAG-book-assistant',
    live: null,
    reel: null,
    status: null,
  },
  {
    title: 'Movie_Recommendation_NLP',
    tag: 'NLP · Recommender',
    description: 'Content-based movie recommendation app with TF-IDF cosine similarity on 45K+ movies. FastAPI backend, Streamlit frontend, and live TMDB posters.',
    tech: ['Python', 'scikit-learn', 'FastAPI', 'Streamlit', 'TMDB API'],
    link: 'https://github.com/sakshithyadav/Movie_Recommendation_NLP',
    live: null,
    reel: null,
    status: null,
  },
];

const dataProjects = [
  {
    title: 'Mental_Health_Score_Predictor',
    tag: 'ML · FastAPI',
    description: 'Predicts a student\'s mental health score (0–10) from screen time, sleep, stress and lifestyle habits. ML model served with FastAPI, sunrise-themed web UI.',
    tech: ['Python', 'FastAPI', 'ML', 'Jupyter Notebook'],
    link: 'https://github.com/sakshithyadav/Mental_Health_Score_Predictor',
  },
  {
    title: 'Credit_Risk_Assessment_using_SHAP',
    tag: 'ML · Credit Risk',
    description: 'ML-powered Credit Risk Assessment using XGBoost, SHAP, FastAPI, and a web interface for loan default prediction and explainability.',
    tech: ['Python', 'XGBoost', 'SHAP', 'FastAPI'],
    link: 'https://github.com/sakshithyadav/Credit_Risk_Assessment_using_SHAP',
  },
  {
    title: 'E-commerce-sales-analytics-sql',
    tag: 'SQL · Analytics',
    description: 'E-commerce Sales Analytics project using Python, MySQL, and SQL for revenue, customer, product, return, and payment analysis.',
    tech: ['Python', 'MySQL', 'SQL'],
    link: 'https://github.com/sakshithyadav/E-commerce-sales-analytics-sql',
  },
  {
    title: 'Travel-Package-Analysis',
    tag: 'Web Scraping · EDA',
    description: 'Web scraping and exploratory data analysis of TravelTriangle.com travel packages.',
    tech: ['Python', 'Jupyter Notebook'],
    link: 'https://github.com/sakshithyadav/Travel-Package-Analysis',
  },
  {
    title: 'book_my_show_bot',
    tag: 'Automation · Python',
    description: 'Automated BookMyShow ticket availability checker using GitHub Actions, configurable movie, theater, date, and showtime monitoring, with email notifications.',
    tech: ['Python', 'GitHub Actions'],
    link: 'https://github.com/sakshithyadav/book_my_show_bot',
  },
  {
    title: 'Kalashala_TS_EAPCET_College_Predictor',
    tag: 'Flask · Streamlit',
    description: 'TS EAPCET College Predictor using Python, Flask, Streamlit, and SQLite to predict eligible engineering colleges based on student counselling preferences.',
    tech: ['Python', 'Flask', 'Streamlit', 'SQLite'],
    link: 'https://github.com/sakshithyadav/Kalashala_TS_EAPCET_College_Predictor',
  },
];

const groups = {
  featured: { label: 'Featured' },
  data: { label: 'Data & ML' },
};

const GitHubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
  </svg>
);

const Arrow = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

// Quiet supporting card
const SmallCard = ({ p }) => (
  <div className="rounded-2xl bg-white border border-black/[0.07] p-6 hover:border-black/20 transition-colors duration-300 flex flex-col">
    {p.reel && (
      <a href={p.reel} target="_blank" rel="noopener noreferrer" className="font-script text-sm text-brand-accent mb-2 inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity w-fit">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        psst — I made a reel about this one!
      </a>
    )}
    <div className="flex items-center justify-between mb-3">
      <span className="text-[11px] font-bold uppercase tracking-widest text-brand-accent">{p.tag}</span>
      {p.status && <span className="text-[10px] font-bold uppercase tracking-wider text-brand-medium">{p.status}</span>}
    </div>
    <h3 className="text-xl font-black text-brand-dark tracking-tight mb-2">{p.title}</h3>
    <p className="text-sm text-gray-500 leading-relaxed font-medium mb-5 flex-1">{p.description}</p>
    <div className="flex flex-wrap gap-1.5 mb-5">
      {p.tech.map((t) => (
        <span key={t} className="px-2.5 py-1 text-[11px] font-semibold text-gray-500 bg-black/[0.03] rounded-full">{t}</span>
      ))}
    </div>
    <div className="flex items-center gap-4 flex-wrap">
      {p.link ? (
        <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-brand-dark hover:text-brand-accent transition-colors">
          <GitHubIcon className="w-4 h-4" /> GitHub <Arrow className="w-4 h-4" />
        </a>
      ) : (
        <span className="text-sm font-bold text-gray-400">Coming soon</span>
      )}
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark hover:text-brand-accent transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
          Live <Arrow className="w-4 h-4" />
        </a>
      )}
      {p.reel && (
        <a href={p.reel} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark hover:text-brand-accent transition-colors">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          Reel <Arrow className="w-4 h-4" />
        </a>
      )}
    </div>
  </div>
);

const Projects = () => {
  const [tab, setTab] = useState('featured');

  return (
    <section id="projects" className="relative w-full bg-brand-light py-24 md:py-36 px-6 md:px-12 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 bg-white">
            Selected Work
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-[1.05] tracking-tight mb-5">
            Projects I&apos;ve Built
          </h2>
          <p className="text-brand-medium text-base md:text-lg font-medium leading-relaxed">
            A curated selection of AI, RAG, and data projects I&apos;ve built — from agentic systems to local-first ML apps.
          </p>
        </div>
        <div className="inline-flex bg-black/[0.05] rounded-full p-1 mb-12" role="tablist" aria-label="Project categories">
          {Object.entries(groups).map(([key, g]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              role="tab"
              aria-selected={tab === key}
              aria-controls={`panel-${key}`}
              id={`tab-${key}`}
              className={`relative px-5 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${tab === key ? 'text-white' : 'text-brand-medium hover:text-brand-dark'}`}
            >
              {tab === key && (
                <motion.span layoutId="projectTab" className="absolute inset-0 bg-brand-dark rounded-full" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="relative z-10">{g.label}</span>
            </button>
          ))}
        </div>
        {tab === 'featured' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featured.map((p) => (
              <SmallCard key={p.title} p={p} />
            ))}
          </div>
        )}
        {tab === 'data' && (
          <div className="border-t border-black/10">
            {dataProjects.map((p) => (
              <a
                key={p.title}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 py-6 border-b border-black/10 hover:px-2 transition-[padding] duration-300"
              >
                <div className="min-w-0 text-left">
                  <div className="flex items-baseline gap-3 mb-1">
                    <h3 className="text-xl md:text-2xl font-black text-brand-dark tracking-tight group-hover:text-brand-accent transition-colors">
                      {p.title}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">{p.tag}</span>
                  </div>
                  <p className="text-sm text-gray-500 font-medium max-w-xl">{p.description}</p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="hidden md:flex flex-wrap gap-1.5 justify-end max-w-[220px]">
                    {p.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 text-[11px] font-semibold text-gray-500 bg-black/[0.03] rounded-full">{t}</span>
                    ))}
                  </div>
                  <Arrow className="w-5 h-5 text-brand-dark transform group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;