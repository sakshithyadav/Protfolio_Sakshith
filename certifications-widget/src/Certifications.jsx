import { motion } from 'framer-motion';

const certifications = [
  {
    title: 'Python Programming',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    description: 'Comprehensive Python programming course covering fundamentals, data structures, algorithms, and practical applications.',
    skills: ['Python', 'Data Structures', 'Algorithms', 'OOP'],
    link: '/certs/python_certificate.png',
  },
  {
    title: 'MySQL Database Management',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    description: 'Complete database management course covering SQL queries, database design, normalization, and optimization.',
    skills: ['MySQL', 'SQL', 'Database Design', 'Normalization'],
    link: '/certs/mysql_certificate.png',
  },
  {
    title: 'Exploratory Data Analysis (EDA)',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    description: 'Comprehensive EDA techniques including data cleaning, visualization, statistical analysis, and insight extraction.',
    skills: ['Pandas', 'Matplotlib', 'Seaborn', 'Statistics'],
    link: '/certs/EDA_certificate.png',
  },
  {
    title: 'Power BI Data Visualization',
    issuer: 'ICT Academy',
    year: '2026',
    description: 'Business intelligence and data visualization using Power BI, including DAX, data modeling, and dashboard creation.',
    skills: ['Power BI', 'DAX', 'Data Modeling', 'Dashboards'],
    link: '/certs/powerbi_certificate.png',
  },
  {
    title: 'ICT Academy Python Certification',
    issuer: 'ICT Academy of Kerala',
    year: '2025',
    description: 'Advanced Python certification covering web development, automation, and data science applications.',
    skills: ['Python', 'Flask', 'Automation', 'Data Science'],
    link: '/certs/ict_academy_certificate.png',
  },
  {
    title: 'Smart Interview Preparation',
    issuer: 'Smart Interview',
    year: '2025',
    description: 'Technical interview preparation covering system design, coding patterns, and behavioral questions.',
    skills: ['System Design', 'Coding Patterns', 'Algorithms'],
    link: '/certs/smart_interview_certificate.png',
  },
  {
    title: 'CCNA Networking Fundamentals',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    description: 'Cisco Certified Network Associate training covering network fundamentals, routing, switching, and security basics.',
    skills: ['Networking', 'Routing', 'Switching', 'Security'],
    link: '/certs/cisco_certificate.png',
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative w-full bg-brand-light py-16 md:py-24 px-6 md:px-12 overflow-hidden font-sans"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div className="mb-12 md:mb-16 max-w-2xl">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
            Credentials
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-dark leading-[1.1] tracking-tight mb-5">
            Certifications
          </h2>
          <p className="text-brand-medium text-base md:text-lg font-medium leading-relaxed">
            Formal training and credentials that back up the work.
          </p>
        </motion.div>
        {/* Cards */}
        <div className="certifications-grid">
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col bg-white border border-black/5 rounded-2xl p-6 shadow-[0_12px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-shadow duration-500 overflow-hidden"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/10 rounded-bl-[3rem] pointer-events-none" />
              {/* Badge icon */}
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-dark mb-4 shadow-lg">
                <svg className="w-5 h-5 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-accent">
                  {cert.issuer}
                </span>
                <span className="text-xs font-bold text-gray-400">{cert.year}</span>
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2 tracking-tight">
                {cert.title}
              </h3>
              <p className="text-[13px] text-gray-500 leading-relaxed font-medium mb-4 flex-1">
                {cert.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 text-[11px] font-semibold text-gray-600 bg-black/[0.03] border border-black/5 rounded-full"
                  >
                    {s}
                  </span>
                ))}
              </div>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gray-900 group-hover:text-brand-accent transition-colors duration-300 w-fit"
                >
                  View Certificate
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;