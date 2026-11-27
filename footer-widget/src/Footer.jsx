import { useState, useEffect } from 'react';

const EMAIL = 'sakshithyadav10@gmail.com';
const TIMEZONE = 'Asia/Kolkata';
const socials = [
  { label: 'GitHub', href: 'https://github.com/sakshithyadav' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sakshith-gangi-699815258/' },
  { label: 'Email', href: `mailto:sakshithyadav10@gmail.com` },
  { label: 'Projects', href: '#projects' },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const [time, setTime] = useState('');

  useEffect(() => {
    const upd = () =>
      setTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    upd();
    const t = setInterval(upd, 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">
      {/* Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
        <div className="flex flex-col gap-1">
          <p>AI & Generative AI Engineering</p>
          <p>Agentic Systems & RAG Pipelines</p>
          <p>Python Backend Development</p>
        </div>
        <div className="flex flex-col gap-1 md:items-center">
          <p>Based in Hyderabad, India</p>
          <p className="text-white/50 normal-case tracking-normal">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 align-middle" />
            {time} local time
          </p>
          <a href="#projects" className="underline hover:text-white transition-colors mt-1 underline-offset-4 decoration-1">
            View Work
          </a>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <p>Open to Opportunities</p>
          <p>{new Date().getFullYear()}</p>
        </div>
      </div>

      {/* Middle Huge Text */}
      <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden">
        <h2 className="text-[18vw] md:text-[16vw] leading-none font-sans font-bold tracking-tighter lowercase select-none text-[#f4f4f4] w-full text-center">
          sakshith gangi
        </h2>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium">
        <div className="flex flex-col gap-6">
          <a href="#contact" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 font-bold">
            Contact
          </a>
          <p className="font-['Caveat'] text-3xl text-brand-accent normal-case tracking-normal leading-none">
            Sakshith Gangi
          </p>
          <p className="text-white/60 font-mono text-[9px] md:text-[10px]">
            &copy; {new Date().getFullYear()} &middot; Built with care
          </p>
        </div>
        <div className="flex flex-col gap-1 md:items-center">
          <a href="mailto:sakshithyadav10@gmail.com" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase">
            sakshithyadav10@gmail.com
          </a>
        </div>
        <div className="flex flex-row gap-5 md:justify-end md:items-end">
          <a
            href="https://github.com/sakshithyadav"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sakshith-gangi-699815258/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1"
          >
            LinkedIn
          </a>
          <a
            href="mailto:sakshithyadav10@gmail.com"
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1"
          >
            Email
          </a>
          <a
            href="#projects"
            className="underline hover:text-white transition-colors underline-offset-4 decoration-1"
          >
            Projects
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;