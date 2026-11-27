import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const timeline = [
  {
    role: 'AI Developer & Generative AI Engineer',
    org: 'Independent · Hyderabad, India',
    period: '2026 — Present',
    description: 'Building agentic AI systems, RAG pipelines, and LLM applications using LangGraph, FastAPI, Groq, and modern ML stacks. Focused on production-ready generative AI and backend systems.',
    project: {
      name: 'TripMate-Agentic-AI',
      link: 'https://github.com/sakshithyadav/TripMate-Agentic-AI',
      note: 'Agentic AI travel planning platform with LangGraph supervisor architecture, MCP tools, and Human-in-the-Loop approval.',
    },
    tags: ['LangGraph', 'FastAPI', 'Groq', 'MCP', 'PostgreSQL', 'Python'],
    certificate: null,
  },
  {
    role: 'Machine Learning Engineer',
    org: 'Independent Projects',
    period: '2024 — 2025',
    description: 'Developed production-ready ML models and RAG applications including credit risk assessment with SHAP explainability and mental health score prediction served via FastAPI.',
    project: {
      name: 'Credit_Risk_Assessment_using_SHAP',
      link: 'https://github.com/sakshithyadav/Credit_Risk_Assessment_using_SHAP',
      note: 'XGBoost credit risk model with SHAP explainability, FastAPI backend, and web interface for loan default prediction.',
    },
    tags: ['XGBoost', 'SHAP', 'FastAPI', 'Python', 'Scikit-learn'],
    certificate: null,
  },
];

const openSource = [];

const Experience = () => {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 65%', 'end 65%'],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22, restDelta: 0.001 });
  return (
    <section
      id="experience"
      className="relative w-full bg-gradient-to-b from-brand-light via-white to-white py-20 md:py-28 px-6 md:px-12 overflow-hidden font-sans"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div className="mb-14 md:mb-16 max-w-2xl">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
            Where I&apos;ve Worked
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark leading-[1.1] tracking-tight mb-5">
            Practical Experience
          </h2>
          <p className="text-gray-500 text-base md:text-lg font-medium leading-relaxed">
            Professional roles and open-source work where I&apos;ve contributed to real products used by real people.
          </p>
        </motion.div>
        {/* Timeline */}
        <div ref={trackRef} className="relative ml-2 md:ml-4 space-y-12 mb-20">
          {/* faint track */}
          <div className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-brand-accent/20" />
          {/* scroll-linked fill */}
          <motion.div style={{ scaleY: fill }} className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-brand-accent origin-top" />
          {timeline.map((item) => (
            <motion.div key={item.org} className="relative pl-8 md:pl-12">
              <div className="bg-brand-light/60 border border-black/5 rounded-3xl p-7 md:p-8 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-shadow duration-500">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h3 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">
                    {item.role}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-accent whitespace-nowrap">
                    {item.period}
                  </span>
                </div>
                <p className="text-base font-bold text-brand-medium mb-4">
                  {item.org}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed font-medium mb-4">
                  {item.description}
                </p>
                {item.project && (
                  <p className="text-sm text-gray-500 leading-relaxed font-medium mb-5">
                    <span className="text-brand-dark font-semibold">Built </span>
                    <a
                      href={item.project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-brand-dark hover:text-brand-accent transition-colors underline underline-offset-2 decoration-brand-accent/40"
                    >
                      {item.project.name} ↗
                    </a>
                    {' — '}{item.project.note}
                  </p>
                )}
                {item.certificate && (
                  <a
                    href={item.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mb-5 px-3.5 py-1.5 text-xs font-bold text-brand-dark bg-white border border-brand-accent/30 rounded-full hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300 shadow-sm"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    View internship certificate ↗
                  </a>
                )}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-[11px] font-semibold text-gray-600 bg-white border border-black/5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {openSource.length > 0 && (
        <motion.div>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-2xl md:text-3xl font-black text-brand-dark tracking-tight">
              Open Source Contributions
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {openSource.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-white border border-black/5 rounded-2xl p-6 hover:border-brand-accent/30 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-all duration-400"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-black text-gray-900 group-hover:text-brand-accent transition-colors">
                    {repo.name}
                  </h4>
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-brand-accent transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H8M17 7v9" />
                  </svg>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                  {repo.description}
                </p>
              </a>
            ))}
          </div>
        </motion.div>
        )}
      </div>
    </section>
  );
};

export default Experience;
