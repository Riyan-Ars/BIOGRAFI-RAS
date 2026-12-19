import React, { useEffect, useRef } from 'react';

/**
 * Custom Desktop X-Wing Starfighter Cursor
 * - Zero React re-renders: animated strictly via requestAnimationFrame + DOM refs
 * - Nose aims smoothly along flight direction and settles to standard cursor angle (-135deg)
 * - Hovering buttons/links scales up and brightens crimson ion thrusters
 * - Clicking emits a subtle crimson laser pulse from the nosecone
 * - Automatically disabled on touch devices / coarse pointers / reduced motion
 */
export default function XWingCursor() {
  const shipRef = useRef(null);
  const pulseRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const shipEl = shipRef.current;
    const pulseEl = pulseRef.current;
    if (!shipEl || !pulseEl) return;

    document.body.classList.add('has-xwing-cursor');

    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let angle = -135; // standard upper-left cursor direction
    let targetAngle = -135;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let lastMoveTime = 0;
    let rafId = null;

    const normalizeAngleDelta = (from, to) => {
      let delta = ((to - from + 540) % 360) - 180;
      return delta;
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

      if (Math.hypot(dx, dy) > 2.2) {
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
        void pulseEl.offsetWidth; // restart crisp CSS animation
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

    const tick = (now) => {
      // Ultra-responsive direct follow so clicking feels crisp & accurate
      x += (targetX - x) * 0.48;
      y += (targetY - y) * 0.48;

      // Gently return nose to natural pointer angle (-135deg) after stopping
      if (now - lastMoveTime > 420 && !isPressed) {
        targetAngle = -135;
      }

      angle += normalizeAngleDelta(angle, targetAngle) * 0.16;

      const scale = isPressed ? 0.88 : isHovering ? 1.18 : 1;
      shipEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
        1
      )}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg) scale(${scale})`;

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
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={pulseRef} className="xwing-click-pulse" aria-hidden="true" />
      <div ref={shipRef} className="xwing-cursor" aria-hidden="true">
        <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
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
