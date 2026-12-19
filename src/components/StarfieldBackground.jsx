import React, { useEffect, useRef } from 'react';

export default function StarfieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const starCount = Math.min(135, Math.floor((width * height) / 12500));
    const stars = Array.from({ length: starCount }, () => {
      const roll = Math.random();
      const tint =
        roll > 0.84
          ? '239, 68, 68' // Mustafar crimson ember
          : roll > 0.72
          ? '251, 146, 60' // Faint molten amber ash
          : '248, 244, 246'; // Crisp distant star
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: roll > 0.84 ? Math.random() * 1.85 + 0.55 : Math.random() * 1.35 + 0.35,
        vx: (Math.random() - 0.5) * 0.14,
        vy: roll > 0.72 ? -(Math.random() * 0.32 + 0.12) : (Math.random() - 0.5) * 0.1 - 0.04,
        alpha: roll > 0.84 ? Math.random() * 0.65 + 0.2 : Math.random() * 0.7 + 0.14,
        twinkleSpeed: Math.random() * 0.022 + 0.008,
        phase: Math.random() * Math.PI * 2,
        tint,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.twinkleSpeed;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        const a = s.alpha * (0.55 + 0.45 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${a.toFixed(3)})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="space-bg" aria-hidden="true">
      <div className="nebula-glow nebula-top-left" />
      <div className="nebula-glow nebula-mid-right" />
      <div className="nebula-glow nebula-bottom-left" />
      <canvas ref={canvasRef} className="starfield-canvas" />
    </div>
  );
}
