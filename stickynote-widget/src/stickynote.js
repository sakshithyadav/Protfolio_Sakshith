// StickyNote — vanilla JS, no React needed.
// Renders a sticky note tucked into the seam between two sections.
//
// This file is the SINGLE source of truth for the sticky notes:
// the widget ships as a plain static bundle mounted onto the
// mount points declared in site/index.html
//   #stickynote-education  -> between About and Experience
//   #stickynote-highlight  -> between Projects and LeetCode

(function () {
  'use strict';

  const notes = [
    {
      // One combined education note (B.Tech + Intermediate), right side.
      id: 'stickynote-education',
      side: 'right',
      rotate: '3deg',
      color: '#d3e8f2',
      foldColor: '#a9cfe0',
      // Sit the note astride the seam so it is never clipped.
      top: '-7rem',
      html: `
        <div class="sticky-note" style="--sticky-top: -7rem; transform: rotate(3deg);">
          <div class="sticky-tape"></div>
          <div class="sticky-paper" style="background: #d3e8f2;">
            <p class="sticky-line sticky-emoji">🎓 Education —</p>
            <p class="sticky-line sticky-main">B.Tech in <strong>CSE (Data Science)</strong> &ndash; CGPA <strong>9.04/10</strong></p>
            <p class="sticky-footer">Marri Laxman Reddy Institute of Technology & Management</p>
            <div class="sticky-divider"></div>
            <p class="sticky-line sticky-main">Intermediate (<strong>MPC</strong>) &ndash; <strong>985/1000</strong></p>
            <p class="sticky-footer sticky-footer-tight sticky-last">Sri Chaitanya Junior College &middot; Jul 2020 &ndash; Mar 2022</p>
            <div class="sticky-fold" style="background: #a9cfe0;"></div>
          </div>
        </div>
      `,
    },
    {
      id: 'stickynote-highlight',
      side: 'right',
      rotate: '4deg',
      color: '#fdf0a3',
      foldColor: '#e9d98c',
      top: '-2.5rem',
      html: `
        <div class="sticky-note" style="--sticky-top: -2.5rem; transform: rotate(4deg);">
          <div class="sticky-tape"></div>
          <div class="sticky-paper" style="background: #fdf0a3;">
            <p class="sticky-line sticky-emoji sticky-underline">☘︎ Highlight —</p>
            <p class="sticky-line sticky-main">3rd Place — Smart India Hackathon <strong>2025</strong></p>
            <p class="sticky-footer">MLRITM</p>
            <div class="sticky-fold" style="background: #e9d98c;"></div>
          </div>
        </div>
      `,
    },
  ];

  function mount(note) {
    const el = document.getElementById(note.id);
    if (!el) {
      console.warn('StickyNote mount point not found:', note.id);
      return;
    }
    // Guard against double mounting (e.g. script evaluated twice).
    if (el.querySelector('.sticky-note')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'sticky-wrapper';
    wrapper.innerHTML = note.html;
    el.appendChild(wrapper);
    console.log('Mounted StickyNote:', note.id);
  }

  function init() {
    notes.forEach(mount);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
