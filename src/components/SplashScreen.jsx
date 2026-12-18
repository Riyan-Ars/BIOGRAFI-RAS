import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Splits `./images/logo-light.png` on the fly into 3 pixel-accurate transparent layers:
 *  - platinumLayer: outer geometric 'R' frame
 *  - blueLayer: left 'A' + inner 'R' bowl
 *  - goldLayer: diagonal golden-amber accent ribbon
 */
function useSplitLogoLayers(src) {
  const [layers, setLayers] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const w = img.width;
      const h = img.height;

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = w;
      srcCanvas.height = h;
      const sctx = srcCanvas.getContext('2d');
      sctx.drawImage(img, 0, 0);
      const srcData = sctx.getImageData(0, 0, w, h);
      const d = srcData.data;

      const makeBuffer = () => new ImageData(w, h);
      const platImg = makeBuffer();
      const blueImg = makeBuffer();
      const goldImg = makeBuffer();

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const a = d[i + 3];
        if (a === 0) continue;

        // Classify pixel into Gold, Royal Blue, or Platinum-White
        if (r > 190 && g > 110 && b < 95) {
          goldImg.data[i] = r;
          goldImg.data[i + 1] = g;
          goldImg.data[i + 2] = b;
          goldImg.data[i + 3] = a;
        } else if (b - r > 55) {
          blueImg.data[i] = r;
          blueImg.data[i + 1] = g;
          blueImg.data[i + 2] = b;
          blueImg.data[i + 3] = a;
        } else {
          platImg.data[i] = r;
          platImg.data[i + 1] = g;
          platImg.data[i + 2] = b;
          platImg.data[i + 3] = a;
        }
      }

      const toUrl = (imgData) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d').putImageData(imgData, 0, 0);
        return c.toDataURL('image/png');
      };

      setLayers({
        platinum: toUrl(platImg),
        blue: toUrl(blueImg),
        gold: toUrl(goldImg),
      });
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
  const particleCanvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('assembling'); // assembling -> locked -> exiting
  const exitStartedRef = useRef(false);

  const triggerExit = () => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;
    setPhase('exiting');
    setProgress(100);

    // Release 3D Name Tag drop right as the splash screen opens into Hero
    setTimeout(() => {
      if (onReleaseDrop) onReleaseDrop();
    }, 200);

    setTimeout(() => {
      if (onFinish) onFinish();
    }, 820);
  };

  // Ambient converging cyber particles on canvas
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const palette = ['59, 130, 246', '147, 197, 253', '245, 158, 11', '248, 250, 252'];
    const particles = Array.from({ length: 46 }, (_, idx) => {
      const angle = (idx / 46) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 120 + Math.random() * Math.max(w, h) * 0.36;
      return {
        angle,
        dist,
        targetDist: 55 + Math.random() * 115,
        speed: 0.012 + Math.random() * 0.016,
        radialEase: 0.025 + Math.random() * 0.025,
        size: 1.1 + Math.random() * 2.1,
        color: palette[idx % palette.length],
        alpha: 0.25 + Math.random() * 0.65,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2 - 22;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed;
        p.dist += (p.targetDist - p.dist) * p.radialEase;

        const x = cx + Math.cos(p.angle) * p.dist;
        const y = cy + Math.sin(p.angle) * p.dist * 0.72;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Choreography timeline (~3.2s total)
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const DURATION_MS = 3150;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed >= 1350 && !exitStartedRef.current) {
        setPhase((prev) => (prev === 'assembling' ? 'locked' : prev));
      }

      if (elapsed >= DURATION_MS) {
        triggerExit();
      } else if (!exitStartedRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      className={`splash-overlay ${phase === 'exiting' ? 'splash-exiting' : ''}`}
      aria-label="Opening Intro"
    >
      {/* Background Nebulas & Orbiting Particle Canvas */}
      <div className="splash-nebula splash-nebula-blue" aria-hidden="true" />
      <div className="splash-nebula splash-nebula-amber" aria-hidden="true" />
      <canvas
        ref={particleCanvasRef}
        className="splash-particle-canvas"
        aria-hidden="true"
      />

      {/* Center Animated RA Monogram Emblem */}
      <div className="splash-center-stage">
        <div className={`splash-emblem-box ${phase === 'locked' || phase === 'exiting' ? 'is-locked' : ''}`}>
          {/* Expanding Orbit Rings & Lock-in Shockwave */}
          <div className="splash-orbit-ring ring-outer" aria-hidden="true" />
          <div className="splash-orbit-ring ring-inner" aria-hidden="true" />
          <div className="splash-shockwave" aria-hidden="true" />

          {/* Animated SVG Energy Ribbon Strokes tracing the RA Monogram geometry */}
          <svg
            className="splash-trace-svg"
            viewBox="0 0 490 490"
            fill="none"
            aria-hidden="true"
          >
            {/* Outer Platinum 'R' Energy Trace */}
            <path
              className="trace-path trace-platinum"
              d="M 218 188 L 64 38 L 282 38 C 382 38 432 104 432 184 C 432 258 384 312 316 326 L 444 452 L 304 452 L 210 356"
            />
            {/* Royal Blue 'A' + Inner Loop Energy Trace */}
            <path
              className="trace-path trace-blue"
              d="M 152 346 L 64 436 L 64 136 L 236 330 M 164 118 L 278 118 C 332 118 354 150 354 184 C 354 220 328 248 276 248 L 204 248"
            />
            {/* Golden-Amber Diagonal Slash Energy Trace */}
            <path
              className="trace-path trace-gold"
              d="M 186 234 L 366 418"
            />
          </svg>

          {/* 3 Pixel-Perfect Geometric Logo Layers Assembling + Masked Metallic Sheen */}
          <div className="splash-logo-layers">
            {layers ? (
              <>
                <img
                  src={layers.platinum}
                  alt=""
                  className="ra-layer ra-layer-platinum"
                />
                <img
                  src={layers.blue}
                  alt=""
                  className="ra-layer ra-layer-blue"
                />
                <img
                  src={layers.gold}
                  alt="RAS Logo"
                  className="ra-layer ra-layer-gold"
                />
              </>
            ) : (
              <img
                src="./images/logo-light.png"
                alt="RAS Logo"
                className="ra-layer ra-layer-fallback"
              />
            )}

            {/* Diagonal Specular Light Sweep strictly masked to the RA logo silhouette */}
            <div
              className="ra-metallic-sheen"
              style={{
                WebkitMaskImage: "url('./images/logo-light.png')",
                maskImage: "url('./images/logo-light.png')",
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Brand Typography & Progress Beam */}
        <div className="splash-hud">
          <div className="splash-brand-caption">
            <span className="splash-brand-name">RIYAN ARYA SYAHPUTRA</span>
            <span className="splash-brand-sub">CREATIVE TECHNOLOGIST</span>
          </div>

          <div className="splash-progress-track">
            <div
              className="splash-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Skip Intro Button */}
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
