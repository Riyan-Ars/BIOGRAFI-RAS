import React, { useEffect, useRef } from 'react';

/**
 * Custom Desktop X-Wing Starfighter Cursor
 * - Zero React re-renders: animated strictly via requestAnimationFrame + DOM refs
 * - Twin flickering afterburner jet flames stretch dynamically with flight speed
 * - Lightweight canvas emits glowing plasma/ember exhaust sparks from both engines
 * - Clicking emits a subtle crimson laser pulse from the nosecone
 * - Automatically disabled on touch devices / coarse pointers / reduced motion
 */
export default function XWingCursor() {
  const trailCanvasRef = useRef(null);
  const shipRef = useRef(null);
  const flameTopRef = useRef(null);
  const flameBotRef = useRef(null);
  const pulseRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const canvas = trailCanvasRef.current;
    const shipEl = shipRef.current;
    const pulseEl = pulseRef.current;
    if (!canvas || !shipEl || !pulseEl) return;

    const ctx = canvas.getContext('2d');
    document.body.classList.add('has-xwing-cursor');

    let width = 0;
    let height = 0;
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

    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let angle = -135;
    let targetAngle = -135;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let lastMoveTime = 0;
    let currentSpeed = 0;
    let rafId = null;

    // Live exhaust particles emitted directly behind the two engine nozzles
    const sparks = [];
    const maxSparks = 72;

    const normalizeAngleDelta = (from, to) => ((to - from + 540) % 360) - 180;

    const spawnExhaust = (px, py, angRad, scale, speed, hoverBoost) => {
      const dirX = -Math.cos(angRad);
      const dirY = -Math.sin(angRad);
      const perpX = -dirY;
      const perpY = dirX;

      const emitOffsets = [-5.5, 5.5]; // twin engine Y offsets matching SVG thrusters
      for (let i = 0; i < emitOffsets.length; i++) {
        if (sparks.length >= maxSparks) sparks.shift();
        const oy = emitOffsets[i] * scale;
        const backDist = 11.5 * scale;
        const sx = px + dirX * backDist + perpX * oy + (Math.random() - 0.5) * 1.4;
        const sy = py + dirY * backDist + perpY * oy + (Math.random() - 0.5) * 1.4;

        const thrust = (0.7 + Math.min(2.2, speed * 0.08)) * (hoverBoost ? 1.35 : 1);
        const spread = (Math.random() - 0.5) * 0.45;
        const vx = (dirX + perpX * spread) * (1.2 + Math.random() * 1.6) * thrust;
        const vy = (dirY + perpY * spread) * (1.2 + Math.random() * 1.6) * thrust;

        sparks.push({
          x: sx,
          y: sy,
          vx,
          vy,
          life: 1,
          decay: 0.045 + Math.random() * 0.04,
          size: (1.5 + Math.random() * 1.9) * (hoverBoost ? 1.15 : 1),
          hot: Math.random() > 0.45,
        });
      }
    };

    const onMove = (e) => {
      const dx = e.clientX - targetX;
      const dy = e.clientY - targetY;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        x = targetX;
        y = targetY;
        isVisible = true;
        shipEl.classList.add('visible');
      }

      const moveDist = Math.hypot(dx, dy);
      if (moveDist > 1.8) {
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        lastMoveTime = performance.now();
      }

      const interactive =
        e.target &&
        e.target.closest &&
        e.target.closest(
          'a, button, input, textarea, select, [role="button"], [role="slider"], label'
        );
      isHovering = Boolean(interactive);
      shipEl.classList.toggle('is-hovering', isHovering);
    };

    const onDown = (e) => {
      isPressed = true;
      shipEl.classList.add('is-pressed');
      if (pulseEl) {
        pulseEl.style.left = `${e.clientX}px`;
        pulseEl.style.top = `${e.clientY}px`;
        pulseEl.classList.remove('firing');
        void pulseEl.offsetWidth;
        pulseEl.classList.add('firing');
      }
    };

    const onUp = () => {
      isPressed = false;
      shipEl.classList.remove('is-pressed');
    };

    const onLeave = () => {
      isVisible = false;
      shipEl.classList.remove('visible');
    };

    let lastEmit = 0;
    const tick = (now) => {
      const prevX = x;
      const prevY = y;
      x += (targetX - x) * 0.48;
      y += (targetY - y) * 0.48;

      const frameSpeed = Math.hypot(x - prevX, y - prevY);
      currentSpeed += (frameSpeed - currentSpeed) * 0.25;

      if (now - lastMoveTime > 420 && !isPressed) {
        targetAngle = -135;
      }

      angle += normalizeAngleDelta(angle, targetAngle) * 0.16;
      const scale = isPressed ? 0.88 : isHovering ? 1.18 : 1;

      shipEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
        1
      )}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg) scale(${scale})`;

      // Dynamic flickering twin jet flames stretched by speed & hover boost
      const flickerA = 0.88 + Math.sin(now * 0.055) * 0.18 + Math.random() * 0.12;
      const flickerB = 0.88 + Math.cos(now * 0.062) * 0.18 + Math.random() * 0.12;
      const baseLen = (isHovering ? 1.32 : 0.92) + Math.min(1.05, currentSpeed * 0.09);

      if (flameTopRef.current) {
        flameTopRef.current.style.transform = `scaleX(${(baseLen * flickerA).toFixed(2)})`;
      }
      if (flameBotRef.current) {
        flameBotRef.current.style.transform = `scaleX(${(baseLen * flickerB).toFixed(2)})`;
      }

      // Emit plasma exhaust sparks behind both engines
      if (isVisible) {
        const emitInterval = currentSpeed > 2 ? 16 : 58;
        if (now - lastEmit >= emitInterval) {
          lastEmit = now;
          spawnExhaust(x, y, (angle * Math.PI) / 180, scale, currentSpeed, isHovering);
        }
      }

      // Render & update exhaust sparks on canvas
      ctx.clearRect(0, 0, width, height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.92;
        s.vy *= 0.92;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const r = Math.max(0.4, s.size * s.life);
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fillStyle = s.hot
          ? `rgba(255, 226, 178, ${(s.life * 0.92).toFixed(3)})`
          : `rgba(239, 68, 68, ${(s.life * 0.78).toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-xwing-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={trailCanvasRef} className="xwing-exhaust-canvas" aria-hidden="true" />
      <div ref={pulseRef} className="xwing-click-pulse" aria-hidden="true" />
      <div ref={shipRef} className="xwing-cursor" aria-hidden="true">
        <svg viewBox="-18 0 82 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cursorJetFlame" x1="15" y1="0" x2="-16" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff7ed" stopOpacity="1" />
              <stop offset="28%" stopColor="#fb923c" stopOpacity="0.95" />
              <stop offset="68%" stopColor="#ef4444" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Animated Twin Afterburner Jet Flames */}
          <g className="xw-flame-group" ref={flameTopRef} style={{ transformOrigin: '15px 14.5px' }}>
            <path d="M15 11.8 L-16 14.5 L15 17.2 Z" fill="url(#cursorJetFlame)" />
            <path d="M15 13.1 L-3 14.5 L15 15.9 Z" fill="#fff7ed" opacity="0.9" />
          </g>
          <g className="xw-flame-group" ref={flameBotRef} style={{ transformOrigin: '15px 25.5px' }}>
            <path d="M15 22.8 L-16 25.5 L15 28.2 Z" fill="url(#cursorJetFlame)" />
            <path d="M15 24.1 L-3 25.5 L15 26.9 Z" fill="#fff7ed" opacity="0.9" />
          </g>

          {/* Upper & Lower S-Foil Wings */}
          <path d="M26 16 L10 3 L18 3 L36 16 Z" fill="#1e1518" stroke="#f87171" strokeWidth="1" />
          <path d="M26 24 L10 37 L18 37 L36 24 Z" fill="#1e1518" stroke="#f87171" strokeWidth="1" />

          {/* Wingtip Laser Cannons */}
          <line x1="12" y1="3" x2="36" y2="3" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="12" y1="37" x2="36" y2="37" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" />

          {/* Glowing Twin Ion Thrusters */}
          <circle className="xw-thruster" cx="15" cy="14.5" r="2.8" fill="#fb923c" />
          <circle className="xw-thruster" cx="15" cy="25.5" r="2.8" fill="#fb923c" />
          <rect x="15" y="12" width="11" height="5" rx="1.5" fill="#2c1d22" stroke="#94a3b8" strokeWidth="0.7" />
          <rect x="15" y="23" width="11" height="5" rx="1.5" fill="#2c1d22" stroke="#94a3b8" strokeWidth="0.7" />

          {/* Fuselage & Nose */}
          <path
            d="M17 16 L41 17 L60 19.2 L62 20 L60 20.8 L41 23 L17 24 Z"
            fill="#e2e8f0"
            stroke="#0f0a0c"
            strokeWidth="0.8"
          />
          {/* Sith Crimson Squadron Stripe */}
          <path d="M35 17.6 L55 19.3 L55 20.7 L35 22.4 Z" fill="#dc2626" />
          {/* Cockpit Canopy */}
          <path d="M28 17.4 L37 18.2 L35.5 20 L37 21.8 L28 22.6 Z" fill="#090406" stroke="#f87171" strokeWidth="0.7" />
        </svg>
      </div>
    </>
  );
}
