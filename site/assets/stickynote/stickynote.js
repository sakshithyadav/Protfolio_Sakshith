(function(){const o=[{id:"stickynote-education",side:"right",rotate:"3deg",color:"#d3e8f2",foldColor:"#a9cfe0",top:"-7rem",html:`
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
      `},{id:"stickynote-highlight",side:"right",rotate:"4deg",color:"#fdf0a3",foldColor:"#e9d98c",top:"-2.5rem",html:`
        <div class="sticky-note" style="--sticky-top: -2.5rem; transform: rotate(4deg);">
          <div class="sticky-tape"></div>
          <div class="sticky-paper" style="background: #fdf0a3;">
            <p class="sticky-line sticky-emoji sticky-underline">☘︎ Highlight —</p>
            <p class="sticky-line sticky-main">3rd Place — Smart India Hackathon <strong>2025</strong></p>
            <p class="sticky-footer">MLRITM</p>
            <div class="sticky-fold" style="background: #e9d98c;"></div>
          </div>
        </div>
      `}];function c(t){const i=document.getElementById(t.id);if(!i){console.warn("StickyNote mount point not found:",t.id);return}if(i.querySelector(".sticky-note"))return;const s=document.createElement("div");s.className="sticky-wrapper",s.innerHTML=t.html,i.appendChild(s),console.log("Mounted StickyNote:",t.id)}function e(){o.forEach(c)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()})();
