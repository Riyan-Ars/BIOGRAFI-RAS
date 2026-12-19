import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const SPLASH_DURATION_MS = 4050;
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

// Smooth cubic Bézier helper for graceful banking X-Wing flight path
function cubicBezier(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  return (
    mt * mt * mt * p0 +
    3 * mt * mt * t * p1 +
    3 * mt * t * t * p2 +
    t * t * t * p3
  );
}

function cubicBezierDeriv(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  return (
    3 * mt * mt * (p1 - p0) +
    6 * mt * t * (p2 - p1) +
    3 * t * t * (p3 - p2)
  );
}

// Ease-in-out sine-cubic hybrid for cinematic Starfighter acceleration
function easeFlight(t) {
  return t < 0.5
    ? 2.2 * t * t * (1.2 - 0.4 * t)
    : 1 - Math.pow(-2 * t + 2, 2.35) / 2;
}

export default function SplashScreen({ onReleaseDrop, onFinish }) {
  const layers = useSplitLogoLayers('./images/logo-light.png');
  const canvasRef = useRef(null);
  const progressFillRef = useRef(null);
  const xwingRef = useRef(null);
  const exitStartedRef = useRef(false);
  const timersRef = useRef([]);
  const [logoState, setLogoState] = useState('hidden'); // hidden -> ignite -> locked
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
    setLogoState('locked');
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

  // Unified 60–120fps Canvas Engine: Hyperspace Stars + Curved X-Wing Plasma Contrails + Ignition Shockwave
  useEffect(() => {
    if (!isReady) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const shipEl = xwingRef.current;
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

    // Orbiting Mustafar embers
    const emberPalette = ['239, 68, 68', '251, 146, 60', '244, 240, 242'];
    const embers = Array.from({ length: 44 }, (_, i) => ({
      angle: (i / 44) * Math.PI * 2 + Math.random() * 0.4,
      radius: 170 + Math.random() * Math.max(width, height) * 0.36,
      targetRadius: 88 + Math.random() * 145,
      angularSpeed: (0.13 + Math.random() * 0.16) * (i % 2 === 0 ? 1 : -0.65),
      size: 1 + Math.random() * 1.9,
      color: emberPalette[i % emberPalette.length],
      alpha: 0.18 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    // Radial Hyperspace Starfield Lines during opening flyby
    const hyperspaceStars = Array.from({ length: 68 }, () => {
      const a = Math.random() * Math.PI * 2;
      return {
        angle: a,
        dist: 10 + Math.random() * Math.max(width, height) * 0.45,
        speed: 0.55 + Math.random() * 1.65,
        size: 0.9 + Math.random() * 1.4,
        isCrimson: Math.random() > 0.72,
      };
    });

    // Store curved flight history for smooth glowing plasma ribbon contrails
    const trailHistory = [];
    const FLIGHT_DURATION = 1.48; // seconds
    let ignited = false;
    let locked = false;

    const getFlightPose = (u) => {
      // S-curve arc sweeping from lower-left foreground straight across dead center (cx, cy) toward upper-right horizon
      const cx = width * 0.5;
      const cy = height * 0.5 - 24;

      const p0x = -0.18 * width;
      const p0y = cy + 0.24 * height;
      const p1x = cx - 0.16 * width;
      const p1y = cy + 0.08 * height;
      const p2x = cx + 0.16 * width;
      const p2y = cy - 0.06 * height;
      const p3x = 1.2 * width;
      const p3y = cy - 0.28 * height;

      const e = Math.max(0, Math.min(1, easeFlight(u)));
      const x = cubicBezier(p0x, p1x, p2x, p3x, e);
      const y = cubicBezier(p0y, p1y, p2y, p3y, e);
      const dx = cubicBezierDeriv(p0x, p1x, p2x, p3x, e);
      const dy = cubicBezierDeriv(p0y, p1y, p2y, p3y, e);
      const angle = Math.atan2(dy, dx);

      // Perspective zoom: larger closer in the left foreground, sleeker pulling away to upper-right
      const scale = 1.18 - 0.52 * e + Math.sin(e * Math.PI) * 0.18;
      // Dynamic banking roll as ship curves across center
      const bank = Math.sin(e * Math.PI * 1.6) * 18;

      return { x, y, angle, scale, bank, e };
    };

    const drawContrailRibbon = (offsetY, coreWidth, outerColor, coreColor, alphaScale) => {
      if (trailHistory.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 1; i < trailHistory.length; i++) {
        const prev = trailHistory[i - 1];
        const curr = trailHistory[i];
        const age = i / (trailHistory.length - 1); // 0 = old tail, 1 = right behind engine
        const fade = Math.pow(age, 1.9) * alphaScale;
        if (fade < 0.015) continue;

        const px = prev.x + Math.cos(prev.angle + Math.PI / 2) * (offsetY * prev.scale);
        const py = prev.y + Math.sin(prev.angle + Math.PI / 2) * (offsetY * prev.scale);
        const cx = curr.x + Math.cos(curr.angle + Math.PI / 2) * (offsetY * curr.scale);
        const cy = curr.y + Math.sin(curr.angle + Math.PI / 2) * (offsetY * curr.scale);

        // Outer crimson plasma glow
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(cx, cy);
        ctx.strokeStyle = `rgba(${outerColor}, ${(fade * 0.58).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, (coreWidth * 2.9 * age + 1.5) * curr.scale);
        ctx.stroke();

        // Hot incandescent inner core
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(cx, cy);
        ctx.strokeStyle = `rgba(${coreColor}, ${(fade * 0.96).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, coreWidth * age * curr.scale);
        ctx.stroke();
      }
      ctx.restore();
    };

    const draw = (now) => {
      if (exitStartedRef.current) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      const cx = width * 0.5;
      const cy = height * 0.5 - 24;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle radial hyperspace jump lines settling cleanly as logo ignites
      const warpIntensity = Math.max(0, Math.min(1, 1 - (elapsed - 0.72) / 0.85));
      const maxR = Math.hypot(width, height) * 0.58;
      if (warpIntensity > 0.01) {
        ctx.lineCap = 'round';
        for (let i = 0; i < hyperspaceStars.length; i++) {
          const s = hyperspaceStars[i];
          s.dist += s.speed * (240 + 680 * warpIntensity) * dt;
          if (s.dist > maxR) s.dist = 18 + Math.random() * 45;
          const tailLen = (14 + 54 * warpIntensity) * s.speed * 0.65;
          const x1 = cx + Math.cos(s.angle) * s.dist;
          const y1 = cy + Math.sin(s.angle) * s.dist;
          const x0 = cx + Math.cos(s.angle) * Math.max(8, s.dist - tailLen);
          const y0 = cy + Math.sin(s.angle) * Math.max(8, s.dist - tailLen);

          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.lineWidth = s.size;
          ctx.strokeStyle = s.isCrimson
            ? `rgba(248, 113, 113, ${(0.34 * warpIntensity).toFixed(3)})`
            : `rgba(244, 240, 242, ${(0.28 * warpIntensity).toFixed(3)})`;
          ctx.stroke();
        }
      }

      // 2. X-Wing flight path + curved glowing plasma contrails
      const u = elapsed / FLIGHT_DURATION;
      if (u <= 1.05) {
        const pose = getFlightPose(Math.min(1, u));
        // Push rear-of-engines anchor slightly behind the ship center
        const rearDist = 42 * pose.scale;
        trailHistory.push({
          x: pose.x - Math.cos(pose.angle) * rearDist,
          y: pose.y - Math.sin(pose.angle) * rearDist,
          angle: pose.angle,
          scale: pose.scale,
        });
        if (trailHistory.length > 34) trailHistory.shift();

        if (shipEl) {
          const deg = (pose.angle * 180) / Math.PI;
          const shipOpacity =
            u < 0.08 ? u / 0.08 : u > 0.88 ? Math.max(0, (1 - u) / 0.12) : 1;
          shipEl.style.opacity = shipOpacity.toFixed(3);
          shipEl.style.transform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(
            1
          )}px, 0) translate(-50%, -50%) perspective(900px) rotateZ(${deg.toFixed(
            2
          )}deg) rotateX(${pose.bank.toFixed(2)}deg) scale(${pose.scale.toFixed(3)})`;
        }
      } else {
        if (shipEl) shipEl.style.opacity = '0';
        // Slowly retire remaining contrail tail cleanly behind the emerging logo
        if (trailHistory.length > 0) trailHistory.shift();
      }

      // Render 4 glowing curved engine plasma ribbons
      const trailFade = u <= 1.0 ? 1 : Math.max(0, 1 - (elapsed - FLIGHT_DURATION) / 0.65);
      if (trailFade > 0.01 && trailHistory.length >= 2) {
        drawContrailRibbon(-18, 2.2, '220, 38, 38', '254, 215, 170', trailFade * 0.85);
        drawContrailRibbon(-8, 3.0, '239, 68, 68', '255, 245, 224', trailFade);
        drawContrailRibbon(8, 3.0, '239, 68, 68', '255, 245, 224', trailFade);
        drawContrailRibbon(18, 2.2, '220, 38, 38', '254, 215, 170', trailFade * 0.85);
      }

      // 3. Center ignition energy flare EXACTLY as X-Wing slices past dead center!
      const flareTime = elapsed - 0.66;
      if (flareTime >= 0 && flareTime < 0.72) {
        const ft = flareTime / 0.72;
        const flareAlpha = Math.sin(ft * Math.PI);
        const flareW = width * (0.28 + ft * 0.62);
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 120 + ft * 130);
        g.addColorStop(0, `rgba(255, 241, 224, ${(flareAlpha * 0.62).toFixed(3)})`);
        g.addColorStop(0.28, `rgba(239, 68, 68, ${(flareAlpha * 0.42).toFixed(3)})`);
        g.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, 120 + ft * 130, 0, Math.PI * 2);
        ctx.fill();

        // Crisp anamorphic lightsaber streak across center horizon
        const hGrad = ctx.createLinearGradient(cx - flareW / 2, cy, cx + flareW / 2, cy);
        hGrad.addColorStop(0, 'rgba(239, 68, 68, 0)');
        hGrad.addColorStop(0.45, `rgba(248, 113, 113, ${(flareAlpha * 0.75).toFixed(3)})`);
        hGrad.addColorStop(0.5, `rgba(255, 247, 237, ${(flareAlpha * 0.95).toFixed(3)})`);
        hGrad.addColorStop(0.55, `rgba(248, 113, 113, ${(flareAlpha * 0.75).toFixed(3)})`);
        hGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = hGrad;
        ctx.fillRect(cx - flareW / 2, cy - 1.5, flareW, 3);
      }

      // 4. Orbiting Mustafar ember stardust
      const emberReveal = Math.min(1, elapsed / 1.1);
      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        p.angle += p.angularSpeed * dt;
        p.phase += dt * 1.9;
        p.radius += (p.targetRadius - p.radius) * Math.min(1, dt * 1.5);
        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius * 0.78;
        const alpha = p.alpha * emberReveal * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Trigger Logo ignition right as the X-Wing crosses the center!
      if (!ignited && elapsed >= 0.68) {
        ignited = true;
        setLogoState('ignite');
      }
      if (!locked && elapsed >= 1.72) {
        locked = true;
        setLogoState('locked');
      }

      // Smooth GPU scaleX progress bar
      const rawProg = Math.min(1, (elapsed * 1000) / SPLASH_DURATION_MS);
      const easedProg = 1 - Math.pow(1 - rawProg, 1.9);
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${easedProg.toFixed(4)})`;
      }

      if (elapsed * 1000 >= SPLASH_DURATION_MS) {
        triggerExit();
      } else {
        animId = window.requestAnimationFrame(draw);
      }
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isReady]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const showLogo = logoState === 'ignite' || logoState === 'locked';
  const isLocked = logoState === 'locked';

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

      {/* Sleek Perspective-Animated X-Wing Starfighter (positioned directly by RAF engine) */}
      <div ref={xwingRef} className="xwing-craft-sprite" aria-hidden="true">
        <svg
          className="xwing-svg-v2"
          viewBox="0 0 240 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="xwHull" x1="58" y1="48" x2="228" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1b1417" />
              <stop offset="32%" stopColor="#463d42" />
              <stop offset="68%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#f8fafc" />
            </linearGradient>
            <linearGradient id="xwWing" x1="42" y1="10" x2="132" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1a1216" />
              <stop offset="55%" stopColor="#3b2f35" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <radialGradient id="xwIon" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7ed" />
              <stop offset="45%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#dc2626" />
            </radialGradient>
          </defs>

          {/* Back/Outer S-Foil Wings in Attack Position */}
          <path d="M104 49 L40 6 L66 6 L132 49 Z" fill="url(#xwWing)" stroke="#94a3b8" strokeWidth="0.9" strokeOpacity="0.6" />
          <path d="M104 71 L40 114 L66 114 L132 71 Z" fill="url(#xwWing)" stroke="#94a3b8" strokeWidth="0.9" strokeOpacity="0.6" />

          {/* Crimson Squadron Wing Markings */}
          <path d="M74 28 L94 28 L104 35 L84 35 Z" fill="#dc2626" opacity="0.9" />
          <path d="M74 92 L94 92 L104 85 L84 85 Z" fill="#dc2626" opacity="0.9" />

          {/* 4 Wingtip Laser Cannons with Crisp Muzzle Tips */}
          <line x1="46" y1="6" x2="132" y2="6" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="118" y1="6" x2="142" y2="6" stroke="#fca5a5" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="52" y1="16" x2="124" y2="16" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />

          <line x1="46" y1="114" x2="132" y2="114" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="118" y1="114" x2="142" y2="114" stroke="#fca5a5" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="52" y1="104" x2="124" y2="104" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />

          {/* 4 Engine Nacelles */}
          <rect x="64" y="34" width="42" height="11" rx="3" fill="#231a1f" stroke="#cbd5e1" strokeWidth="0.9" strokeOpacity="0.6" />
          <rect x="64" y="75" width="42" height="11" rx="3" fill="#231a1f" stroke="#cbd5e1" strokeWidth="0.9" strokeOpacity="0.6" />
          <rect x="70" y="23" width="34" height="9" rx="2.5" fill="#1b1216" stroke="#94a3b8" strokeWidth="0.8" strokeOpacity="0.5" />
          <rect x="70" y="88" width="34" height="9" rx="2.5" fill="#1b1216" stroke="#94a3b8" strokeWidth="0.8" strokeOpacity="0.5" />

          {/* Glowing Ion Engine Cores */}
          <circle cx="64" cy="39.5" r="4.5" fill="url(#xwIon)" />
          <circle cx="64" cy="80.5" r="4.5" fill="url(#xwIon)" />
          <circle cx="70" cy="27.5" r="3.4" fill="url(#xwIon)" />
          <circle cx="70" cy="92.5" r="3.4" fill="url(#xwIon)" />

          {/* Sleek Main Hull & Tapered Nosecone */}
          <path
            d="M68 47 L148 49 L224 56.5 L230 60 L224 63.5 L148 71 L68 73 L62 60 Z"
            fill="url(#xwHull)"
            stroke="#e2e8f0"
            strokeWidth="0.8"
            strokeOpacity="0.55"
          />

          {/* Panel Detail Lines & Sith Crimson Nose Stripes */}
          <path d="M134 52 L208 57.5 L208 62.5 L134 68 Z" fill="#dc2626" opacity="0.88" />
          <line x1="158" y1="50" x2="158" y2="70" stroke="#0f172a" strokeWidth="1" opacity="0.45" />
          <line x1="184" y1="53" x2="184" y2="67" stroke="#0f172a" strokeWidth="1" opacity="0.4" />

          {/* Astromech Droid Socket behind Cockpit */}
          <circle cx="101" cy="60" r="4.2" fill="#e2e8f0" stroke="#1e1b1e" strokeWidth="1.2" />
          <circle cx="101" cy="60" r="1.8" fill="#ef4444" />

          {/* Tinted Fighter Cockpit Canopy */}
          <path
            d="M112 52 L144 54.5 L139 60 L144 65.5 L112 68 Z"
            fill="#070406"
            stroke="#f87171"
            strokeWidth="1"
          />
          <line x1="121" y1="53.5" x2="136" y2="57" stroke="#fca5a5" strokeWidth="0.9" opacity="0.65" />
        </svg>
      </div>

      {/* ACT 2: Center Emblem & Minimal HUD (Ignites Directly Out of the X-Wing's Plasma Wake) */}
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
