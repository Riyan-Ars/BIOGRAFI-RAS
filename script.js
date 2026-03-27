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
          // Dripping Liquid Melt Sequence
          loader.classList.add('melting');
          btn.style.transform = 'translate(-50%, -50%) scale(0.9)';
          btn.style.transition = 'transform .4s cubic-bezier(.175, 0.885, 0.32, 1.275)';
          
          setTimeout(() => {
            loader.classList.add('out');
            document.body.classList.remove('no-scroll');
            document.dispatchEvent(new Event('enterSite'));
            setTimeout(triggerHeroIn, 400);
            
            setTimeout(() => { loader.style.display = 'none'; }, 1000);
          }, 2800); // Wait for liquid to fully cover (matches CSS mobile duration)
        });
      } else {
        loader.classList.add('out');
        triggerHeroIn();
        document.body.classList.remove('no-scroll');
        document.dispatchEvent(new Event('enterSite'));
        setTimeout(() => { loader.style.display = 'none'; }, 800);
      }
    }, 450);
  });
})();

/* =====================
   2. HERO ENTRANCE
   ===================== */
function triggerHeroIn() {
  document.querySelectorAll('.reveal-hero').forEach((el, i) => {
    el.style.transition = 'opacity .8s ease, filter .8s ease-out, transform .8s cubic-bezier(.23,1,.32,1)';
    el.style.transitionDelay = (i * 120) + 'ms';
    el.style.opacity  = '1';
    el.style.filter   = 'blur(0)';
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
  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia("(pointer: coarse)").matches;
  if (window.innerWidth < 1024 || isTouch) {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (dot) dot.remove();
    if (ring) ring.remove();
    // Re-enable default native cursors for touch / narrow screens
    const style = document.createElement('style');
    style.textContent = '*, body, a, button { cursor: auto !important; } a, button, .gi, .project-card { cursor: pointer !important; }';
    document.head.appendChild(style);
    return;
  }
  
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const text = document.getElementById('cursorText');
  if (!dot || !ring || !text) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;
  let hoveredEl = null;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    
    if (!hoveredEl) {
      dot.style.left = mx + 'px'; 
      dot.style.top = my + 'px';
    }
  });

  document.addEventListener('mousedown', () => {
    ring.style.transform = 'translate(-50%, -50%) scale(0.85)';
  });
  document.addEventListener('mouseup', () => {
    ring.style.transform = 'translate(-50%, -50%) scale(1)';
  });

  (function animRing() {
    let targetX = mx;
    let targetY = my;

    if (hoveredEl) {
      const rect = hoveredEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      // Magnetic pull: offset cursor slightly towards element center
      targetX = mx + (cx - mx) * 0.2;
      targetY = my + (cy - my) * 0.2;

      // Element pull: offset element slightly towards mouse
      const dx = (mx - cx) * 0.25;
      const dy = (my - cy) * 0.25;
      hoveredEl.style.transform = `translate(${dx}px, ${dy}px)`;
      
      // Stick dot nearer to center of element
      dot.style.left = cx + (mx - cx) * 0.15 + 'px';
      dot.style.top = cy + (my - cy) * 0.15 + 'px';
    }

    rx += (targetX - rx) * 0.15; 
    ry += (targetY - ry) * 0.15;
    
    ring.style.left = rx + 'px'; 
    ring.style.top = ry + 'px';
    
    requestAnimationFrame(animRing);
  })();

  const interactives = document.querySelectorAll('a, button, .gi, .gf-btn, .mbadge, .project-card, .pf-visual, .sc');
  
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('hovered');
      
      const isViewable = el.classList.contains('gi') || el.classList.contains('project-card') || el.classList.contains('pf-visual');
      if (isViewable) {
        ring.classList.add('view-mode');
        text.textContent = 'View';
        dot.classList.add('hidden');
      } else if (!el.closest('.enter-btn, .back-to-top, .music-toggle, .nav-toggle, #lightbox')) {
        hoveredEl = el;
      }
    });
    
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('hovered');
      ring.classList.remove('view-mode');
      text.textContent = '';
      dot.classList.remove('hidden');
      
      if (hoveredEl === el) {
        hoveredEl.style.transform = '';
        hoveredEl = null;
      }
      
      // Re-sync immediately to prevent cursor detaching visually
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });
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
   10. PARALLAX & DEPTH
   ===================== */
window.addEventListener('scroll', () => {
  if (window.innerWidth < 1024) return; // Optimize for mobile
  const sy = window.scrollY;
  
  // Hero Orbs
  document.querySelectorAll('.hero-orb').forEach((orb, i) => {
    orb.style.transform = `translateY(${sy * (.12 + i * .06)}px)`;
  });
  
  // About Section Depth
  const about = document.getElementById('about');
  if (about) {
    const aboutTop = about.offsetTop;
    const aboutH = about.offsetHeight;
    if (sy > aboutTop - window.innerHeight && sy < aboutTop + aboutH) {
      const p = (sy - (aboutTop - window.innerHeight)) / (window.innerHeight + aboutH);
      const photo = document.querySelector('.about-photo');
      const badge = document.querySelector('.avail-badge');
      if (photo) photo.style.transform = `translateY(${(p - 0.5) * -40}px) scale(1.02)`;
      if (badge) badge.style.transform = `translateX(-50%) translateY(${(p - 0.5) * 50}px)`;
    }
  }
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
   19. QUOTE SECTION INTERACTIVE
   ===================== */
(function initQuoteInteraction() {
  const quoteSec = document.querySelector('.quote-section');
  const quoteBlock = document.querySelector('.quote-block');
  const shapes = document.querySelectorAll('.q-shape');
  if (!quoteSec || !quoteBlock) return;

  // Mouse tracking for qb-deco (glow follows mouse)
  quoteBlock.addEventListener('mousemove', e => {
    const rect = quoteBlock.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    quoteBlock.style.setProperty('--mouse-x', `${x}%`);
    quoteBlock.style.setProperty('--mouse-y', `${y}%`);
  });

  // Scroll Parallax for Shapes
  window.addEventListener('scroll', () => {
    if (window.innerWidth < 1024) return;
    const scrollY = window.scrollY;
    const sectionTop = quoteSec.offsetTop;
    const sectionHeight = quoteSec.offsetHeight;
    const viewportHeight = window.innerHeight;

    // Only animate if section is near viewport
    if (scrollY > sectionTop - viewportHeight && scrollY < sectionTop + sectionHeight) {
      const relativeScroll = scrollY - (sectionTop - viewportHeight);
      const progress = relativeScroll / (viewportHeight + sectionHeight);

      shapes.forEach((shape, i) => {
        const speed = (i + 1) * 12; // softer speeds
        const yPos = (progress - 0.5) * speed * 2.5;
        const rotate = (progress - 0.5) * 12;
        shape.style.transform = `translateY(${yPos}px) rotate(${rotate}deg)`;
      });
    }
  }, { passive: true });
})();

/* =====================
   20. SNAKE GATE GAME (Loading Screen)
   ===================== */
(function initSnakeGame() {
  if (window.innerWidth < 1024) return; // Desktop only as requested for full interactivity
  const canvas = document.getElementById('snakeCanvas');
  const scoreEl = document.getElementById('snakeScore');
  const enterBtn = document.getElementById('enterBtn');
  const gameOverEl = document.getElementById('gameOver');
  const finalScoreEl = document.getElementById('finalScore');
  const restartBtn = document.getElementById('restartGame');
  
  if (!canvas || !scoreEl || !gameOverEl) return;
  const ctx = canvas.getContext('2d');

  let w, h, score = 0;
  const size = 16;
  let snake = [{x: 10, y: 10}, {x: 9, y: 10}, {x: 8, y: 10}];
  let dir = {x: 1, y: 0}, nextDir = {x: 1, y: 0};
  let food = {x: 15, y: 15};
  let gameStarted = false;
  let isGameOver = false;
  let frameCount = 0;

  function resetGame() {
    snake = [{x: 10, y: 10}, {x: 9, y: 10}, {x: 8, y: 10}];
    dir = {x: 1, y: 0};
    nextDir = {x: 1, y: 0};
    score = 0;
    scoreEl.textContent = '0';
    isGameOver = false;
    gameStarted = false;
    gameOverEl.classList.remove('show');
    spawnFood();
  }

  restartBtn.addEventListener('click', resetGame);

  function triggerGameOver() {
    isGameOver = true;
    finalScoreEl.textContent = score;
    gameOverEl.classList.add('show');
  }

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    spawnFood();
  }
  resize();
  window.addEventListener('resize', resize);

  function spawnFood() {
    food = {
      x: Math.floor(Math.random() * (w / size)),
      y: Math.floor(Math.random() * (h / size))
    };
  }

  window.addEventListener('keydown', e => {
    if (isGameOver) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      gameStarted = true;
      if (e.key === 'ArrowUp' && dir.y === 0) nextDir = {x: 0, y: -1};
      if (e.key === 'ArrowDown' && dir.y === 0) nextDir = {x: 0, y: 1};
      if (e.key === 'ArrowLeft' && dir.x === 0) nextDir = {x: -1, y: 0};
      if (e.key === 'ArrowRight' && dir.x === 0) nextDir = {x: 1, y: 0};
    }
  });

  // Touch / Swipe Controls for Mobile
  let touchStartX = 0, touchStartY = 0;
  canvas.addEventListener('touchstart', e => {
    if (isGameOver) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, {passive: true});

  canvas.addEventListener('touchend', e => {
    if (isGameOver) return;
    gameStarted = true;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) > 30 && dir.x === 0) nextDir = {x: dx > 0 ? 1 : -1, y: 0};
    } else {
      if (Math.abs(dy) > 30 && dir.y === 0) nextDir = {x: 0, y: dy > 0 ? 1 : -1};
    }
  }, {passive: true});

  function update() {
    if (isGameOver) return;
    
    if (!gameStarted) {
      // Auto move snake smoothly until player starts
      if (frameCount % 40 === 0) {
        const head = snake[0];
        const gridW = Math.floor(w / size);
        const gridH = Math.floor(h / size);
        if (dir.x === 1 && head.x > gridW * 0.8) nextDir = {x: 0, y: 1};
        else if (dir.y === 1 && head.y > gridH * 0.8) nextDir = {x: -1, y: 0};
        else if (dir.x === -1 && head.x < gridW * 0.2) nextDir = {x: 0, y: -1};
        else if (dir.y === -1 && head.y < gridH * 0.2) nextDir = {x: 1, y: 0};
      }
    }

    dir = nextDir;
    const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};

    // Wrap around
    const gridW = Math.floor(w / size);
    const gridH = Math.floor(h / size);
    if (head.x < 0) head.x = gridW - 1;
    if (head.x >= gridW) head.x = 0;
    if (head.y < 0) head.y = gridH - 1;
    if (head.y >= gridH) head.y = 0;

    // Self collision
    if (snake.some(s => s.x === head.x && s.y === head.y)) {
      triggerGameOver();
      return;
    }

    snake.unshift(head);

    // Eat food
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      scoreEl.textContent = score;
      spawnFood();
    } else {
      snake.pop();
    }

    // Interactive Button Glow
    if (enterBtn) {
      const btnRect = enterBtn.getBoundingClientRect();
      const headPx = {x: head.x * size + size/2, y: head.y * size + size/2};
      const centerX = btnRect.left + btnRect.width/2;
      const centerY = btnRect.top + btnRect.height/2;
      const dist = Math.hypot(headPx.x - centerX, headPx.y - centerY);
      
      if (dist < 200) {
        const intensity = Math.max(0, 1 - dist / 200);
        enterBtn.style.boxShadow = `0 0 ${20 + intensity * 40}px rgba(167, 139, 250, ${0.2 + intensity * 0.5})`;
        enterBtn.style.transform = `translate(-50%, -50%) scale(${1 + intensity * 0.03})`;
      } else {
        enterBtn.style.boxShadow = '';
        enterBtn.style.transform = '';
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Draw Food
    const fx = food.x * size + size/2;
    const fy = food.y * size + size/2;
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#a78bfa';
    ctx.fillStyle = '#a78bfa';
    ctx.beginPath();
    ctx.arc(fx, fy, 5 + Math.sin(Date.now()/150)*2, 0, Math.PI*2);
    ctx.fill();

    // Draw Snake Body
    snake.forEach((s, i) => {
      const alpha = 1 - (i / snake.length) * 0.8;
      ctx.shadowBlur = i === 0 ? 25 : 10;
      ctx.shadowColor = i === 0 ? '#fff' : `rgba(167, 139, 250, ${alpha})`;
      ctx.fillStyle = i === 0 ? '#fff' : `rgba(167, 139, 250, ${alpha})`;
      
      ctx.beginPath();
      const r = i === 0 ? 6 : 4; // Rounded corners
      ctx.roundRect(s.x * size + 3, s.y * size + 3, size - 6, size - 6, r);
      ctx.fill();
    });
    
    ctx.shadowBlur = 0;
  }

  function loop() {
    frameCount++;
    if (frameCount % 6 === 0) update(); // Control speed
    draw();
    if (!document.getElementById('loader').classList.contains('out')) {
      requestAnimationFrame(loop);
    }
  }
  loop();
})();

/* =====================
   CONSOLE SIGNATURE
   ===================== */
console.log(
  '%c RAS Portfolio %c Creative Technologist ',
  'background:#7c3aed;color:#fff;padding:4px 10px;border-radius:4px 0 0 4px;font-weight:700;',
  'background:#f472b6;color:#fff;padding:4px 10px;border-radius:0 4px 4px 0;'
);
