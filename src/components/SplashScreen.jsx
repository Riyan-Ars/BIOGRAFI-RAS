import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const SPLASH_DURATION_MS = 3850;
const LOGO_START_MS = 920;
const LOCK_AT_MS = 1950;
const RELEASE_DROP_OFFSET_MS = 220;
const FINISH_OFFSET_MS = 860;

/**
 * Splits `./images/logo-light.png` once on mount into 3 crisp transparent layers:
 *  - platinum: outer geometric 'R' frame
 *  - crimson: left 'A' + inner 'R' bowl
 *  - gold: diagonal Mustafar amber/gold accent ribbon
 */
function useSplitLogoLayers(src) {
  const [layers, setLayers] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = w;
      srcCanvas.height = h;
      const sctx = srcCanvas.getContext('2d');
      sctx.drawImage(img, 0, 0);
      const d = sctx.getImageData(0, 0, w, h).data;

      const platImg = new ImageData(w, h);
      const crimsonImg = new ImageData(w, h);
      const goldImg = new ImageData(w, h);

      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3];
        if (a === 0) continue;
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];

        const target =
          r > 180 && g > 105 && b < 110
            ? goldImg.data
            : r - b > 60 && g < 110
            ? crimsonImg.data
            : platImg.data;

        target[i] = r;
        target[i + 1] = g;
        target[i + 2] = b;
        target[i + 3] = a;
      }

      const toDataUrl = (imgData) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d').putImageData(imgData, 0, 0);
        return c.toDataURL('image/png');
      };

      setLayers({
        platinum: toDataUrl(platImg),
        crimson: toDataUrl(crimsonImg),
        gold: toDataUrl(goldImg),
      });
    };
    img.onerror = () => {
      if (!cancelled) setLayers('fallback');
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  return layers;
}

export default function SplashScreen({ onReleaseDrop, onFinish }) {
  const layers = useSplitLogoLayers('./images/logo-light.png');
  const canvasRef = useRef(null);
  const progressFillRef = useRef(null);
  const exitStartedRef = useRef(false);
  const timersRef = useRef([]);
  const [flybyActive, setFlybyActive] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const isReady = layers !== null;

  const schedule = (fn, delay) => {
    const id = window.setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  };

  const triggerExit = () => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;
    setShowLogo(true);
    setIsLocked(true);
    setIsExiting(true);

    if (progressFillRef.current) {
      progressFillRef.current.style.transform = 'scaleX(1)';
    }

    schedule(() => {
      if (onReleaseDrop) onReleaseDrop();
    }, RELEASE_DROP_OFFSET_MS);

    schedule(() => {
      if (onFinish) onFinish();
    }, FINISH_OFFSET_MS);
  };

  // Smooth DPR-aware floating Mustafar embers + subtle diagonal speed lines during X-Wing flyby
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const palette = [
      '239, 68, 68',   // Sith crimson
      '220, 38, 38',   // Deep lightsaber red
      '251, 146, 60',  // Mustafar ember
      '244, 240, 242', // Ash platinum
    ];
    const count = 42;
    const particles = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const startRadius = 150 + Math.random() * Math.max(width, height) * 0.36;
      return {
        angle,
        radius: startRadius,
        targetRadius: 88 + Math.random() * 145,
        angularSpeed: (0.14 + Math.random() * 0.16) * (i % 2 === 0 ? 1 : -0.6),
        size: 1 + Math.random() * 1.9,
        color: palette[i % palette.length],
        baseAlpha: 0.18 + Math.random() * 0.44,
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Subtle hyperspace streaks during Act 1 flyby
    const streaks = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 70 + Math.random() * 130,
      speed: 780 + Math.random() * 620,
      alpha: 0.12 + Math.random() * 0.22,
      isWarm: Math.random() > 0.55,
    }));

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Draw diagonal streaks fading smoothly out after X-Wing clears center
      const streakFade = Math.max(0, Math.min(1, 1 - (elapsed - 0.9) / 0.8));
      if (streakFade > 0.01) {
        const dx = 0.965; // ~-15 deg diagonal matching X-Wing flight angle
        const dy = -0.26;
        ctx.lineCap = 'round';
        for (let i = 0; i < streaks.length; i++) {
          const s = streaks[i];
          s.x -= dx * s.speed * dt;
          s.y -= dy * s.speed * dt;
          if (s.x < -160 || s.y > height + 160) {
            s.x = width + Math.random() * 180;
            s.y = Math.random() * height * 0.9;
          }
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + dx * s.len, s.y + dy * s.len);
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = s.isWarm
            ? `rgba(248, 113, 113, ${(s.alpha * streakFade).toFixed(3)})`
            : `rgba(244, 240, 242, ${(s.alpha * 0.7 * streakFade).toFixed(3)})`;
          ctx.stroke();
        }
      }

      // Orbiting Mustafar stardust converging toward logo emblem
      const cx = width * 0.5;
      const cy = height * 0.5 - 24;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.angularSpeed * dt;
        p.phase += dt * 1.8;
        p.radius += (p.targetRadius - p.radius) * Math.min(1, dt * 1.65);

        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius * 0.78;
        const alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase));

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      animId = window.requestAnimationFrame(draw);
    };
    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    // Kick off X-Wing flyby immediately on mount
    const flyId = schedule(() => setFlybyActive(true), 40);
    return () => {
      window.clearTimeout(flyId);
      document.body.style.overflow = '';
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  // Frame-locked timeline: X-Wing flyby -> Logo reveal -> Lock -> Exit & 3D Card Drop
  useEffect(() => {
    if (!isReady || exitStartedRef.current) return;

    const start = performance.now();
    let rafId;

    const logoTimer = schedule(() => {
      if (!exitStartedRef.current) setShowLogo(true);
    }, LOGO_START_MS);

    const lockTimer = schedule(() => {
      if (!exitStartedRef.current) setIsLocked(true);
    }, LOCK_AT_MS);

    const tick = (now) => {
      if (exitStartedRef.current) return;
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / SPLASH_DURATION_MS);
      const eased = 1 - Math.pow(1 - raw, 2.0);

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }

      if (elapsed >= SPLASH_DURATION_MS) {
        triggerExit();
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(logoTimer);
      window.clearTimeout(lockTimer);
    };
  }, [isReady]);

  return (
    <div
      className={`splash-overlay ${showLogo ? 'is-ready' : ''} ${
        isExiting ? 'splash-exiting' : ''
      }`}
      aria-label="Opening Intro"
    >
      {/* Seamless Obsidian & Crimson Backdrop Glows */}
      <div className="splash-nebula splash-nebula-blue" aria-hidden="true" />
      <div className="splash-nebula splash-nebula-amber" aria-hidden="true" />
      <canvas ref={canvasRef} className="splash-particle-canvas" aria-hidden="true" />

      {/* ACT 1: Smooth X-Wing Starfighter Flyby Crossing Center */}
      <div
        className={`xwing-flyby-track ${flybyActive ? 'is-flying' : ''}`}
        aria-hidden="true"
      >
        <div className="xwing-craft">
          {/* Glowing Twin/Quad Crimson-Ember Ion Engine Contrails */}
          <div className="xwing-trails">
            <span className="xwing-trail trail-1" />
            <span className="xwing-trail trail-2" />
            <span className="xwing-trail trail-3" />
            <span className="xwing-trail trail-4" />
          </div>

          {/* Crisp Vector X-Wing Starfighter Silhouette */}
          <svg
            className="xwing-svg"
            viewBox="0 0 220 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Upper & Lower S-Foil Wings (swept back) */}
            <path d="M98 44 L44 10 L62 10 L122 44 Z" fill="#1b1417" stroke="#f87171" strokeWidth="1.1" strokeOpacity="0.6" />
            <path d="M98 66 L44 100 L62 100 L122 66 Z" fill="#1b1417" stroke="#f87171" strokeWidth="1.1" strokeOpacity="0.6" />

            {/* 4 Wingtip Laser Cannons */}
            <line x1="50" y1="10" x2="118" y2="10" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="112" y1="10" x2="124" y2="10" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="50" y1="100" x2="118" y2="100" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="112" y1="100" x2="124" y2="100" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />

            {/* 4 Engine Nacelles */}
            <rect x="64" y="34" width="38" height="10" rx="3" fill="#2a1d22" stroke="#94a3b8" strokeWidth="0.9" />
            <rect x="64" y="66" width="38" height="10" rx="3" fill="#2a1d22" stroke="#94a3b8" strokeWidth="0.9" />
            <rect x="68" y="24" width="32" height="8" rx="2.5" fill="#1f1519" stroke="#94a3b8" strokeWidth="0.8" />
            <rect x="68" y="78" width="32" height="8" rx="2.5" fill="#1f1519" stroke="#94a3b8" strokeWidth="0.8" />

            {/* Hot Ion Thruster Cores */}
            <circle cx="64" cy="39" r="3.4" fill="#fb923c" />
            <circle cx="64" cy="71" r="3.4" fill="#fb923c" />
            <circle cx="68" cy="28" r="2.6" fill="#ef4444" />
            <circle cx="68" cy="82" r="2.6" fill="#ef4444" />

            {/* Sleek Main Fuselage & Nosecone */}
            <path
              d="M72 45 L146 47 L206 53 L210 55 L206 57 L146 63 L72 65 Z"
              fill="url(#xwingBody)"
              stroke="#cbd5e1"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            {/* Sith Crimson Squadron Stripe */}
            <path d="M128 49 L190 53 L190 57 L128 61 Z" fill="#dc2626" opacity="0.85" />
            {/* Dark Tinted Cockpit Canopy */}
            <path d="M108 49 L136 51 L132 55 L136 59 L108 61 Z" fill="#090406" stroke="#f87171" strokeWidth="0.8" />
            <defs>
              <linearGradient id="xwingBody" x1="72" y1="45" x2="210" y2="65" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1c1518" />
                <stop offset="55%" stopColor="#473c41" />
                <stop offset="100%" stopColor="#f1f5f9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* ACT 2: Center Emblem & Minimal HUD (Emerges Smoothly After X-Wing Clears Center) */}
      <div className="splash-center-stage">
        <div className={`splash-emblem-box ${isLocked ? 'is-locked' : ''}`}>
          <div className="splash-halo-glow" aria-hidden="true" />
          <div className="splash-orbit-ring ring-outer" aria-hidden="true" />
          <div className="splash-orbit-ring ring-inner" aria-hidden="true" />
          <div className="splash-shockwave" aria-hidden="true" />

          <div className="splash-logo-layers">
            {layers && layers !== 'fallback' ? (
              <>
                <img
                  src={layers.platinum}
                  alt=""
                  className="ra-layer ra-layer-platinum"
                  decoding="sync"
                  draggable="false"
                />
                <img
                  src={layers.crimson}
                  alt=""
                  className="ra-layer ra-layer-blue"
                  decoding="sync"
                  draggable="false"
                />
                <img
                  src={layers.gold}
                  alt="RAS Logo"
                  className="ra-layer ra-layer-gold"
                  decoding="sync"
                  draggable="false"
                />
              </>
            ) : (
              <img
                src="./images/logo-light.png"
                alt="RAS Logo"
                className="ra-layer ra-layer-fallback"
                draggable="false"
              />
            )}

            <div
              className="ra-metallic-sheen-mask"
              style={{
                WebkitMaskImage: "url('./images/logo-light.png')",
                maskImage: "url('./images/logo-light.png')",
              }}
              aria-hidden="true"
            >
              <div className="ra-metallic-sheen-bar" />
            </div>
          </div>
        </div>

        <div className="splash-hud">
          <div className="splash-brand-caption">
            <span className="splash-brand-name">RIYAN ARYA SYAHPUTRA</span>
            <span className="splash-brand-sub">CREATIVE TECHNOLOGIST</span>
          </div>

          <div className="splash-progress-track">
            <div ref={progressFillRef} className="splash-progress-fill" />
          </div>
        </div>
      </div>

      {/* Minimal Skip Pill */}
      <div className="splash-actions">
        <button
          type="button"
          className="splash-skip-btn"
          onClick={triggerExit}
        >
          <span>Skip</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
