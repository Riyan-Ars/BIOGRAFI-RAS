/* ================================================
   ELITE PORTFOLIO — script.js
   Clean, modular, performance-first
   ================================================ */

/* =====================
   1. LOADER
   ===================== */
(function initLoader() {
  const loader  = document.getElementById('loader');
  const bar     = document.getElementById('loaderBar');
  let progress  = 0;

  // Animate progress bar
  const tick = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 95) { progress = 95; clearInterval(tick); }
    bar.style.width = progress + '%';
  }, 80);

  window.addEventListener('load', () => {
    clearInterval(tick);
    bar.style.width = '100%';
    setTimeout(() => {
      const content = document.getElementById('loaderContent');
      const btn = document.getElementById('enterBtn');
      
      if (content && btn) {
        content.classList.add('fade-out');
        btn.classList.add('show');
        
        btn.addEventListener('click', () => {
          loader.classList.add('out');
          triggerHeroIn();
          document.dispatchEvent(new Event('enterSite'));
          setTimeout(() => { loader.style.display = 'none'; }, 650);
        });
      } else {
        loader.classList.add('out');
        triggerHeroIn();
        document.dispatchEvent(new Event('enterSite'));
        setTimeout(() => { loader.style.display = 'none'; }, 650);
      }
    }, 450);
  });
})();

/* =====================
   2. HERO ENTRANCE
   ===================== */
function triggerHeroIn() {
  document.querySelectorAll('.reveal-hero').forEach((el, i) => {
    el.style.transition = 'opacity .8s ease, transform .8s cubic-bezier(.23,1,.32,1)';
    el.style.transitionDelay = (i * 140) + 'ms';
    el.style.opacity  = '1';
    el.style.transform = 'none';
  });
}

/* =====================
   3. SCROLL PROGRESS BAR
   ===================== */
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const max  = document.documentElement.scrollHeight - window.innerHeight;
  const pct  = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressBar.style.width = pct + '%';
}, { passive: true });

/* =====================
   4. PARTICLES (Hero)
   ===================== */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const P   = [];
  const N   = 55;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const COLORS = ['167,139,250', '244,114,182', '103,232,249'];

  class Dot {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = Math.random() * canvas.height;
      this.vx = (Math.random() - .5) * .35;
      this.vy = (Math.random() - .5) * .35;
      this.r  = Math.random() * 2 + .5;
      this.c  = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.a  = 0; this.life = 0;
      this.max = Math.random() * 280 + 80;
    }
    step() {
      this.x += this.vx; this.y += this.vy; this.life++;
      const p = this.life / this.max;
      this.a  = p < .2 ? p / .2 : p > .8 ? (1 - p) / .2 : 1;
      this.a *= .45;
      if (this.life >= this.max) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.c},${this.a})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < N; i++) P.push(new Dot());

  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < P.length; i++) {
      P[i].step(); P[i].draw();
      for (let j = i + 1; j < P.length; j++) {
        const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 90) {
          ctx.beginPath();
          ctx.moveTo(P[i].x, P[i].y);
          ctx.lineTo(P[j].x, P[j].y);
          ctx.strokeStyle = `rgba(167,139,250,${(1 - d / 90) * .07})`;
          ctx.lineWidth   = .5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  })();
})();

/* =====================
   5. NAVBAR
   ===================== */
(function initNavbar() {
  const nav     = document.getElementById('navbar');
  const toggle  = document.getElementById('navToggle');
  const overlay = document.getElementById('navOverlay');
  const links   = document.querySelectorAll('.overlay-link, .nav-link');

  // Scroll behavior: solid + shrink
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  }, { passive: true });

  // Toggle overlay menu
  function openMenu() {
    nav.classList.add('nav-open');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    nav.classList.remove('nav-open');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () =>
    nav.classList.contains('nav-open') ? closeMenu() : openMenu()
  );

  // Close on link click
  document.querySelectorAll('.overlay-link').forEach(lnk => {
    lnk.addEventListener('click', closeMenu);
  });

  // Active link tracker
  function updateActiveLink() {
    const sY = window.scrollY + 100;
    document.querySelectorAll('section[id]').forEach(sec => {
      const top = sec.offsetTop, h = sec.offsetHeight, id = sec.id;
      if (sY >= top && sY < top + h) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const lnk = document.querySelector(`.nav-link[data-section="${id}"]`);
        if (lnk) lnk.classList.add('active');
      }
    });
  }
})();

/* =====================
   6. SMOOTH SCROLL
   ===================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
  });
});

/* =====================
   7. CUSTOM CURSOR (desktop)
   ===================== */
(function initCursor() {
  if (window.innerWidth < 1024) return;
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * .11; ry += (my - ry) * .11;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a,button,.gi,.gf-btn,.stack-item,.mbadge').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();

/* =====================
   8. SCROLL REVEAL
   ===================== */
(function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseFloat(getComputedStyle(el).getPropertyValue('--d') || '0') * 1000;
      setTimeout(() => {
        el.classList.add('in');
        // Trigger skill bars inside this element
        el.querySelectorAll('.skill-fill').forEach(activateBar);
      }, delay);
      obs.unobserve(el);
    });
  }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[class*="reveal-"]').forEach(el => obs.observe(el));
})();

/* =====================
   9. SKILL BARS
   ===================== */
function activateBar(fill) {
  fill.style.width = (fill.dataset.w || 0) + '%';
}

// Also observe skill panels directly (in case they're not inside a reveal container)
new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(activateBar);
    }
  });
}, { threshold: .25 }).observe(document.querySelector('.skills-layout') || document.body);

/* =====================
   10. PARALLAX (hero orbs)
   ===================== */
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  document.querySelectorAll('.hero-orb').forEach((orb, i) => {
    orb.style.transform = `translateY(${sy * (.12 + i * .06)}px)`;
  });
}, { passive: true });

/* =====================
   11. GALLERY FILTER
   ===================== */
(function initGallery() {
  const btns  = document.querySelectorAll('.gf-btn');
  const items = document.querySelectorAll('.gi');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected','true');

      const f = btn.dataset.filter;
      items.forEach(item => {
        const vis = f === 'all' || item.dataset.category === f;
        if (vis) {
          item.classList.remove('hidden');
          item.style.animation = 'none';
          void item.offsetHeight;
          item.style.animation = 'giReveal .4s ease both';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // Inject animation keyframe
  const s = document.createElement('style');
  s.textContent = '@keyframes giReveal{from{opacity:0;transform:scale(.93)}to{opacity:1;transform:scale(1)}}';
  document.head.appendChild(s);
})();

/* =====================
   12. LIGHTBOX
   ===================== */
(function initLightbox() {
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lbImg');
  const lbSvg   = document.getElementById('lbSvg');
  const lbTitle = document.getElementById('lbTitle');
  const lbCat   = document.getElementById('lbCat');
  const lbCnt   = document.getElementById('lbCounter');
  const btnClose = document.getElementById('lbClose');
  const btnPrev  = document.getElementById('lbPrev');
  const btnNext  = document.getElementById('lbNext');
  const backdrop = lb.querySelector('.lb-backdrop');

  let idx = 0, pool = [];

  function visible() {
    return [...document.querySelectorAll('.gi:not(.hidden)')];
  }

  function open(i) {
    pool = visible();
    idx  = i;
    show();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  function show() {
    const item = pool[idx];
    if (!item) return;
    const img  = item.querySelector('img');
    const ph   = item.querySelector('.gi-placeholder');

    lbTitle.textContent = item.dataset.title || '';
    lbCat.textContent   = (item.dataset.category || '').replace(/^\w/, c => c.toUpperCase());
    lbCnt.textContent   = `${idx + 1} / ${pool.length}`;

    if (img) {
      lbImg.src = img.src; lbImg.alt = lbTitle.textContent;
      lbImg.classList.add('show');
      lbSvg.style.display = 'none';
    } else if (ph) {
      lbImg.classList.remove('show');
      lbSvg.style.display = 'block';
      lbSvg.innerHTML = ph.outerHTML;
      const clone = lbSvg.firstElementChild;
      if (clone) clone.style.cssText = 'width:min(480px,78vw);height:min(340px,55vh);border-radius:16px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;';
    }
  }

  function nav(dir) { idx = (idx + dir + pool.length) % pool.length; show(); }

  // Open on click
  document.querySelectorAll('.gi-inner').forEach((inner, i) => {
    inner.addEventListener('click', () => {
      const items = visible();
      const gi    = inner.closest('.gi');
      const vi    = items.indexOf(gi);
      if (vi !== -1) open(vi);
    });
  });

  btnClose.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  btnPrev.addEventListener('click', () => nav(-1));
  btnNext.addEventListener('click', () => nav(1));

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  nav(-1);
    if (e.key === 'ArrowRight') nav(1);
  });

  // Touch swipe
  let tx = 0;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend',   e => {
    const diff = tx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) nav(diff > 0 ? 1 : -1);
  });
})();

/* =====================
   13. COPY EMAIL
   ===================== */
(function initCopyEmail() {
  const btn = document.getElementById('copyEmail');
  if (!btn) return;
  const fb  = document.getElementById('copyFeedback');

  btn.addEventListener('click', () => {
    const email = btn.dataset.email || '';
    navigator.clipboard.writeText(email).then(() => {
      fb.classList.add('copied');
      // Replace icon with checkmark
      fb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><polyline points="20 6 9 17 4 12"/></svg>`;
      setTimeout(() => {
        fb.classList.remove('copied');
        fb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`;
      }, 2000);
    }).catch(() => {
      // Fallback: show the email in a tooltip
      alert('Email: ' + email);
    });
  });
})();

/* =====================
   14. CONTACT FORM
   ===================== */
(function initForm() {
  const form = document.getElementById('contactForm');
  const btn  = document.getElementById('cfSubmit');
  if (!form || !btn) return;
  const orig = btn.innerHTML;

  form.addEventListener('submit', e => {
    e.preventDefault();
    btn.innerHTML  = `Sending...`;
    btn.disabled   = true;
    btn.style.opacity = '.7';

    // Send data to formsubmit.co
    fetch('https://formsubmit.co/ajax/ras126094@gmail.com', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: form.name.value,
        email: form.email.value,
        subject: form.subject.value || "New message from Portfolio",
        message: form.message.value
      })
    })
    .then(response => response.json())
    .then(data => {
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg> Message Sent!`;
      btn.style.background = 'linear-gradient(135deg,#059669,#10b981)';
      btn.style.opacity = '1';
      form.reset();

      setTimeout(() => {
        btn.innerHTML  = orig;
        btn.style.background = '';
        btn.disabled   = false;
      }, 3500);
    })
    .catch(error => {
      btn.innerHTML = `Error. Try again.`;
      btn.style.background = '#ef4444';
      setTimeout(() => {
        btn.innerHTML  = orig;
        btn.style.background = '';
        btn.disabled   = false;
        btn.style.opacity = '1';
      }, 3000);
    });
  });
})();

/* =====================
   15. BACK TO TOP
   ===================== */
(function initBTT() {
  const btt = document.getElementById('backToTop');
  if (!btt) return;

  window.addEventListener('scroll', () => {
    btt.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* =====================
   16. PROJECT CARD TILT (desktop)
   ===================== */
if (window.matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.project-card, .project-featured').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const x  = (e.clientX - r.left) / r.width  - .5;
      const y  = (e.clientY - r.top)  / r.height - .5;
      card.style.transform = `translateY(-6px) rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
      card.style.transition = 'transform .1s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform .5s cubic-bezier(.23,1,.32,1)';
    });
  });
}

/* =====================
   17. RIPPLE EFFECT
   ===================== */
document.querySelectorAll('.btn, .gf-btn').forEach(el => {
  el.addEventListener('click', e => {
    const r    = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const sp   = document.createElement('span');
    sp.style.cssText = `position:absolute;border-radius:50%;pointer-events:none;
      width:${size}px;height:${size}px;
      left:${e.clientX - r.left - size/2}px;top:${e.clientY - r.top - size/2}px;
      background:rgba(255,255,255,.18);transform:scale(0);
      animation:ripple .55s ease-out forwards;`;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.style.overflow = 'hidden';
    el.appendChild(sp);
    setTimeout(() => sp.remove(), 560);
  });
});
const rStyle = document.createElement('style');
rStyle.textContent = '@keyframes ripple{to{transform:scale(2);opacity:0}}';
document.head.appendChild(rStyle);

/* =====================
   18. BACKGROUND MUSIC
   ===================== */
(function initMusic() {
  const bgMusic = document.getElementById('bgMusic');
  const btnMusic = document.getElementById('musicToggle');
  if (!bgMusic || !btnMusic) return;

  bgMusic.volume = 0.4; // Set a pleasant background volume
  let hasInteracted = false;
  
  // Playlist integration
  const playlist = ['audio.mp3', 'audio1.mp3'];
  let currentTrack = 0;

  // Show the music button after a short delay
  setTimeout(() => {
    btnMusic.classList.add('show');
  }, 1000);

  // Attempt to play music when user clicks the Enter button
  document.addEventListener('enterSite', () => {
    if (!hasInteracted) {
      bgMusic.play().then(() => {
        btnMusic.classList.add('playing');
        hasInteracted = true;
      }).catch(() => {
        // Fallback for strict browsers
        console.warn('Autoplay prevented by browser');
      });
    }
  }, { once: true });

  // Move to next track when current finishes
  bgMusic.addEventListener('ended', () => {
    currentTrack = (currentTrack + 1) % playlist.length;
    bgMusic.src = playlist[currentTrack];
    bgMusic.play().catch(e => console.log('Autoplay prevented on next track'));
  });

  // Toggle button click handler
  btnMusic.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent triggering the document click above
    if (bgMusic.paused) {
      bgMusic.play();
      btnMusic.classList.add('playing');
      hasInteracted = true;
    } else {
      bgMusic.pause();
      btnMusic.classList.remove('playing');
    }
  });
})();

/* =====================
   CONSOLE SIGNATURE
   ===================== */
console.log(
  '%c RAS Portfolio %c Creative Technologist ',
  'background:#7c3aed;color:#fff;padding:4px 10px;border-radius:4px 0 0 4px;font-weight:700;',
  'background:#f472b6;color:#fff;padding:4px 10px;border-radius:0 4px 4px 0;'
);
