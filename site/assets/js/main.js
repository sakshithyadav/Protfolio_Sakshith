/* Sakshith Gangi portfolio — hand-written vanilla JS.
   Scene 1: scroll progress bar, nav state, mobile menu, reveal-on-view. */
'use strict';

/* ---------------- scroll progress bar ---------------- */
const progress = document.getElementById('progress');
let progressTick = false;
function updateProgress() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const p = max > 0 ? window.scrollY / max : 0;
  progress.style.transform = 'scaleX(' + p + ')';
  progressTick = false;
}
window.addEventListener('scroll', () => {
  if (!progressTick) { progressTick = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
updateProgress();

/* ---------------- nav scrolled state ---------------- */
const nav = document.getElementById('nav');
function updateNav() { nav.classList.toggle('scrolled', window.scrollY > 40); }
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ---------------- mobile menu ---------------- */
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-menu a').forEach((a) => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------------- reveal on view (once, -120px margin) ---------------- */
const revealIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }
}, { rootMargin: '0px 0px -120px 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => revealIO.observe(el));

/* ---------------- animated counters (1400 ms ease-out, zero-padded) ---------------- */
function animateCount(el) {
  const end = parseInt(el.dataset.counter, 10) || 0;
  const dur = 1400;
  const out = el.matches('.stat-num-v') ? el : el.querySelector('.stat-num-v');
  if (!out) return;
  const t0 = performance.now();
  function frame(t) {
    const k = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    out.textContent = String(Math.round(end * eased)).padStart(2, '0');
    if (k < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
const counterIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { animateCount(e.target); counterIO.unobserve(e.target); }
  }
}, { rootMargin: '0px 0px -120px 0px' });
document.querySelectorAll('[data-counter]').forEach((el) => counterIO.observe(el));

/* ---------------- projects tabs (sliding pill) ---------------- */
const tabPill = document.getElementById('tab-pill');
const tabButtons = document.querySelectorAll('.tab-btn');
function movePill(btn) {
  tabPill.style.left = btn.offsetLeft + 'px';
  tabPill.style.width = btn.offsetWidth + 'px';
}
function activateTab(name) {
  tabButtons.forEach((b) => {
    const active = b.dataset.tab === name;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
    if (active) movePill(b);
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === 'panel-' + name);
  });
}
tabButtons.forEach((b) => b.addEventListener('click', () => activateTab(b.dataset.tab)));
window.addEventListener('resize', () => {
  const active = document.querySelector('.tab-btn.active');
  if (active) movePill(active);
});
// position the pill once fonts/layout settle
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    const active = document.querySelector('.tab-btn.active');
    if (active) movePill(active);
  });
}
activateTab('featured');

/* ---------------- Konami easter egg ---------------- */
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx = 0;
window.addEventListener('keydown', (e) => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (k === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      konamiIdx = 0;
      triggerKonami();
    }
  } else { konamiIdx = k === KONAMI[0] ? 1 : 0; }
});
function triggerKonami() {
  const overlay = document.getElementById('konami');
  overlay.classList.add('active');
  const emojis = ['♟️','🤖','🚀','☕','🏆','💻','🎉'];
  for (let i = 0; i < 26; i++) {
    const span = document.createElement('span');
    span.className = 'konami-emoji';
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = Math.random() * 100 + '%';
    span.style.animationDelay = (Math.random() * 0.5) + 's';
    span.style.animationDuration = (5 + Math.random() * 2) + 's';
    overlay.appendChild(span);
  }
  setTimeout(() => { overlay.classList.remove('active'); overlay.innerHTML = ''; }, 6000);
}

/* ---------------- Command Palette (Ctrl/Cmd+K) ---------------- */
const cmd = document.getElementById('cmd');
const cmdSearch = document.getElementById('cmd-search');
const cmdList = document.getElementById('cmd-list');
const sections = [
  { label: 'Home', id: 'home', kind: 'go' },
  { label: 'About', id: 'about', kind: 'go' },
  { label: 'Experience', id: 'experience', kind: 'go' },
  { label: 'Projects', id: 'projects', kind: 'go' },
  { label: 'Skills', id: 'skills', kind: 'go' },
  { label: 'Certifications', id: 'certifications', kind: 'go' },
  { label: 'Beyond', id: 'beyond', kind: 'go' },
  { label: 'Off the Clock', id: 'offtheclock', kind: 'go' },
  { label: 'Contact', id: 'contact', kind: 'go' },
  { label: 'GitHub', href: 'https://github.com/sakshithyadav', kind: 'link' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sakshith-gangi-699815258/', kind: 'link' },
  { label: 'Email', href: 'mailto:sakshithyadav10@gmail.com', kind: 'link' },
];
let cmdSelected = 0;
function renderCmd(filter = '') {
  const items = sections.filter(s => s.label.toLowerCase().includes(filter.toLowerCase()));
  cmdList.innerHTML = items.map((s, i) => `
    <li class="cmd-item ${i === 0 ? 'selected' : ''}" data-index="${i}" role="option">
      <span class="cmd-label">${s.label}</span>
      <span class="cmd-kind">${s.kind}</span>
    </li>`).join('');
  cmdSelected = 0;
}
function openCmd() {
  cmd.classList.add('active');
  cmdSearch.value = '';
  renderCmd('');
  cmdSearch.focus();
}
function closeCmd() { cmd.classList.remove('active'); }
function selectCmd(idx) {
  const items = cmdList.querySelectorAll('.cmd-item');
  items.forEach((el, i) => el.classList.toggle('selected', i === idx));
  cmdSelected = idx;
}
function activateCmd() {
  const items = sections.filter(s => s.label.toLowerCase().includes(cmdSearch.value.toLowerCase()));
  const item = items[cmdSelected];
  if (!item) return;
  if (item.kind === 'go') {
    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.open(item.href, item.href.startsWith('mailto') ? '_self' : '_blank', 'noopener,noreferrer');
  }
  closeCmd();
}

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmd.classList.contains('active') ? closeCmd() : openCmd(); }
  if (cmd.classList.contains('active')) {
    if (e.key === 'Escape') closeCmd();
    else if (e.key === 'ArrowDown') { e.preventDefault(); selectCmd(Math.min(cmdSelected + 1, cmdList.children.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selectCmd(Math.max(cmdSelected - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); activateCmd(); }
  }
});
cmdSearch.addEventListener('input', () => renderCmd(cmdSearch.value));
cmdList.addEventListener('click', (e) => {
  const li = e.target.closest('.cmd-item');
  if (li) { cmdSelected = parseInt(li.dataset.index, 10); activateCmd(); }
});
cmd.querySelector('.cmd-backdrop').addEventListener('click', closeCmd);

/* ---------------- console greeting ---------------- */
console.log('%cHey — you opened the console 👀', 'color:#c29f74;font-weight:bold;font-size:15px;');
console.log('%cI\'m Sakshith Gangi · AI Developer · sakshithyadav10@gmail.com', 'color:#1d130c;font-size:12px;line-height:1.5;');
console.log('%cpsst: there\'s a Konami code hidden on the page — ↑↑↓↓←→←→ B A 😉', 'color:#4e3621;font-size:11px;font-style:italic;');

/* ---------------- contact: heading parallax + form submit ---------------- */
const contactHead = document.getElementById('contact-head');
if (contactHead) {
  const contactIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        const onScroll = () => {
          const rect = contactHead.getBoundingClientRect();
          const vh = window.innerHeight;
          const p = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height + vh)));
          const y = -20 + p * 50; // -20% -> +30%
          contactHead.style.transform = `translateY(${y}%)`;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      }
    }
  }, { rootMargin: '0px', threshold: 0 });
  contactIO.observe(contactHead);
}

/* form submit */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = 'Sending…';
    formStatus.className = 'form-status sending';
    const fd = new FormData(contactForm);
    // replace with your own web3forms access_key
    fd.append('access_key', 'YOUR_WEB3FORMS_KEY');
    fd.append('subject', `Portfolio message from ${fd.get('firstName')} ${fd.get('lastName')}`);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(fd))
      });
      const data = await res.json();
      if (data.success) {
        formStatus.textContent = 'Sent! Thanks for reaching out.';
        formStatus.className = 'form-status success';
        contactForm.reset();
      } else {
        formStatus.textContent = 'Something went wrong. Please try again.';
        formStatus.className = 'form-status error';
      }
    } catch {
      formStatus.textContent = 'Network error. Please try again later.';
      formStatus.className = 'form-status error';
    }
  });
}

/* ---------------- terminal typewriter (sakshith --verify) ---------------- */
const termTyped = document.getElementById('term-typed');
const termCursor = document.getElementById('term-cursor');
const termOutput = document.getElementById('term-output');
if (termTyped) {
  const cmd = 'sakshith --verify';
  let i = 0;
  function type() {
    if (i <= cmd.length) {
      termTyped.textContent = cmd.slice(0, i);
      i++;
      setTimeout(type, 90);
    } else {
      termCursor.style.display = 'none';
      setTimeout(showOutput, 350);
    }
  }
  function showOutput() {
    termOutput.textContent = JSON.stringify({
      name: 'Sakshith Gangi',
      role: 'AI Developer | Generative AI Engineer',
      location: 'Hyderabad, Telangana, India',
      education: 'B.Tech CSE (Data Science), CGPA 9.04/10',
      skills: ['LangGraph', 'FastAPI', 'RAG', 'Python', 'Groq', 'Ollama'],
      projects: ['TripMate AI', 'Enterprise IT Support RAG', 'Medical Knowledge RAG', 'Credit Risk XGBoost', 'Mental Health Predictor', 'Kalashala'],
      github: 'https://github.com/sakshithyadav',
      linkedin: 'https://www.linkedin.com/in/sakshith-gangi-699815258/'
    }, null, 2);
  }
  const termIO = new IntersectionObserver((entries) => {
    for (const e of entries) { if (e.isIntersecting) { type(); termIO.unobserve(e.target); } }
  }, { rootMargin: '0px 0px -100px 0px' });
  termIO.observe(termTyped);
}

/* Sticky notes are rendered by the dedicated widget
   (site/assets/stickynote/stickynote.js) so there is exactly
   one mount path and no duplicated notes at the seams. */
