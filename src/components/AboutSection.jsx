import React, { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Palette,
  Award,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music2,
  GraduationCap,
  Briefcase,
  MapPin,
} from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  EXPERIENCE,
  STATS,
  PLAYLIST_TRACKS,
} from '../data/portfolioData';

function StatIcon({ type }) {
  if (type === 'code') return <Code2 size={18} />;
  if (type === 'palette') return <Palette size={18} />;
  return <Award size={18} />;
}

const IDENTITY_TAGS = [
  'Informatics Student',
  'Web Developer',
  'Digital Artist',
  'Photographer',
];

const CANVAS_W = 520;
const CANVAS_H = 612;

export default function AboutSection({
  onSelectPortfolioTab,
  audioState,
}) {
  const {
    isPlaying,
    currentTrackIdx,
    progressPct,
    currentTimeLabel,
    durationLabel,
    onTogglePlay,
    onSelectTrack,
    onNextTrack,
    onPrevTrack,
    onSeekPct,
  } = audioState;

  const activeTrack = PLAYLIST_TRACKS[currentTrackIdx] || PLAYLIST_TRACKS[0];

  // True Paintbrush Canvas Reveal refs (60fps GPU-friendly, zero React re-renders)
  const displayCanvasRef = useRef(null);
  const lastPosRef = useRef(null);
  const hoveringRef = useRef(false);
  const fullRevealRef = useRef(false);
  const fullAlphaRef = useRef(0);
  const wakeRef = useRef(() => {});
  const [forceReveal, setForceReveal] = useState(false);

  useEffect(() => {
    fullRevealRef.current = forceReveal;
    wakeRef.current();
  }, [forceReveal]);

  useEffect(() => {
    const displayCanvas = displayCanvasRef.current;
    if (!displayCanvas) return;
    const dctx = displayCanvas.getContext('2d');

    // Offscreen mask canvas stores persistent wet-ink brushstrokes
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = CANVAS_W;
    maskCanvas.height = CANVAS_H;
    const mctx = maskCanvas.getContext('2d');

    // Offscreen temp layer for clean masking of Anakin & carving of Riyan
    const topCanvas = document.createElement('canvas');
    topCanvas.width = CANVAS_W;
    topCanvas.height = CANVAS_H;
    const tctx = topCanvas.getContext('2d');

    const baseCanvas = document.createElement('canvas');
    baseCanvas.width = CANVAS_W;
    baseCanvas.height = CANVAS_H;
    const bctx = baseCanvas.getContext('2d');

    const userImg = new Image();
    const charImg = new Image();
    let userLoaded = false;
    let charLoaded = false;
    let rafId = null;
    let strokeEnergy = 0;

    // Draw an organic multi-bristle wet brush stamp (NOT a plain circle!)
    const stampBrush = (x, y, angle, speed) => {
      const dynamicSize = Math.max(46, Math.min(82, 78 - speed * 0.4));
      mctx.save();
      mctx.translate(x, y);
      mctx.rotate(angle);

      // Core wet stroke oval stretched along movement direction
      const stretch = 1 + Math.min(0.65, speed * 0.025);
      const grad = mctx.createRadialGradient(0, 0, dynamicSize * 0.12, 0, 0, dynamicSize);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.72)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      mctx.fillStyle = grad;
      mctx.scale(stretch, 0.76);
      mctx.beginPath();
      mctx.arc(0, 0, dynamicSize, 0, Math.PI * 2);
      mctx.fill();

      // Secondary feathered ink bristle streaks for painterly feel
      const bristles = 3;
      for (let i = 0; i < bristles; i++) {
        const oy = (Math.random() - 0.5) * dynamicSize * 0.95;
        const ox = (Math.random() - 0.5) * dynamicSize * 0.55;
        const br = dynamicSize * (0.28 + Math.random() * 0.28);
        const bg = mctx.createRadialGradient(ox, oy, 0, ox, oy, br);
        bg.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
        bg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        mctx.fillStyle = bg;
        mctx.beginPath();
        mctx.arc(ox, oy, br, 0, Math.PI * 2);
        mctx.fill();
      }
      mctx.restore();
    };

    const paintSegment = (x0, y0, x1, y1) => {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const steps = Math.max(1, Math.ceil(dist / 7));

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        stampBrush(x0 + dx * t, y0 + dy * t, angle, dist);
      }
      strokeEnergy = 1;
      wake();
    };

    const render = () => {
      dctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // Smoothly fade full-reveal toggle
      const targetFull = fullRevealRef.current ? 1 : 0;
      fullAlphaRef.current += (targetFull - fullAlphaRef.current) * 0.1;

      // Always fade oldest strokes continuously so the tail vanishes sequentially while brushing
      if (strokeEnergy > 0.005 || hoveringRef.current) {
        mctx.globalCompositeOperation = 'destination-out';
        mctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
        mctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        mctx.globalCompositeOperation = 'source-over';
        strokeEnergy *= hoveringRef.current ? 0.992 : 0.968;
      } else {
        mctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        strokeEnergy = 0;
      }

      // 1. Draw Base User Photo (carved softly where Anakin is painted)
      if (userLoaded) {
        bctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        bctx.globalCompositeOperation = 'source-over';
        bctx.globalAlpha = Math.max(0, 1 - fullAlphaRef.current);
        bctx.drawImage(userImg, 0, 0, CANVAS_W, CANVAS_H);

        if (strokeEnergy > 0.005 && fullAlphaRef.current < 0.99) {
          bctx.globalCompositeOperation = 'destination-out';
          bctx.globalAlpha = 1;
          bctx.drawImage(maskCanvas, 0, 0);
        }
        bctx.globalCompositeOperation = 'source-over';
        bctx.globalAlpha = 1;
        dctx.drawImage(baseCanvas, 0, 0);
      }

      // 2. Draw Top Anakin Layer (revealed strictly inside painted brushstrokes)
      if (charLoaded && (strokeEnergy > 0.005 || fullAlphaRef.current > 0.01)) {
        tctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        tctx.globalCompositeOperation = 'source-over';

        if (fullAlphaRef.current > 0.01) {
          tctx.globalAlpha = fullAlphaRef.current;
          tctx.drawImage(charImg, 0, 0, CANVAS_W, CANVAS_H);
        }

        if (strokeEnergy > 0.005 && fullAlphaRef.current < 0.99) {
          // Composite painted strokes on top using source-in against Anakin image
          tctx.globalAlpha = 1;
          const strokeLayer = baseCanvas; // reuse temp canvas safely after base was drawn!
          bctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
          bctx.globalCompositeOperation = 'source-over';
          bctx.drawImage(charImg, 0, 0, CANVAS_W, CANVAS_H);
          bctx.globalCompositeOperation = 'destination-in';
          bctx.drawImage(maskCanvas, 0, 0);
          bctx.globalCompositeOperation = 'source-over';
          tctx.drawImage(strokeLayer, 0, 0);
        }

        tctx.globalAlpha = 1;
        dctx.drawImage(topCanvas, 0, 0);
      }

      const needsMore =
        strokeEnergy > 0.005 ||
        hoveringRef.current ||
        Math.abs(targetFull - fullAlphaRef.current) > 0.005;

      if (needsMore) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const wake = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };
    wakeRef.current = wake;

    userImg.onload = () => {
      userLoaded = true;
      render();
    };
    charImg.onload = () => {
      charLoaded = true;
      render();
    };
    userImg.src = './images/about-user.png';
    charImg.src = './images/about-character.png';

    const getCanvasPos = (e) => {
      const rect = displayCanvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
        y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
      };
    };

    const onEnter = (e) => {
      hoveringRef.current = true;
      const p = getCanvasPos(e);
      lastPosRef.current = p;
      paintSegment(p.x, p.y, p.x, p.y);
    };

    const onMove = (e) => {
      hoveringRef.current = true;
      const p = getCanvasPos(e);
      const prev = lastPosRef.current || p;
      paintSegment(prev.x, prev.y, p.x, p.y);
      lastPosRef.current = p;
    };

    const onLeave = () => {
      hoveringRef.current = false;
      lastPosRef.current = null;
      wake();
    };

    displayCanvas.addEventListener('pointerenter', onEnter);
    displayCanvas.addEventListener('pointermove', onMove);
    displayCanvas.addEventListener('pointerleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      displayCanvas.removeEventListener('pointerenter', onEnter);
      displayCanvas.removeEventListener('pointermove', onMove);
      displayCanvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        {/* 0. About Me — Borderless Paintbrush Dual-Identity Reveal */}
        <div className="about-intro-grid">
          <div className="about-portrait-col">
            <div
              className={`about-cutout-stage ${forceReveal ? 'is-full-reveal' : ''}`}
              onClick={() => setForceReveal((prev) => !prev)}
              role="button"
              tabIndex={0}
              aria-label="Usap atau klik foto untuk melukis karakter alter ego"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setForceReveal((prev) => !prev);
                }
              }}
            >
              <div className="about-figure-aura" aria-hidden="true" />
              <canvas
                ref={displayCanvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className="about-brush-canvas"
              />
            </div>
          </div>

          <div className="about-narrative-col">
            <span className="about-eyebrow">ABOUT ME</span>
            <h2 className="about-headline">
              Technology &amp; Art{' '}
              <span className="about-headline-accent">in One Vision.</span>
            </h2>

            <p className="about-lead">
              Halo, aku <strong>Riyan Arya Syahputra</strong> — mahasiswa Teknologi
              Informasi di UIN Ar-Raniry Banda Aceh yang percaya bahwa pengalaman
              digital terbaik lahir dari perpaduan logika kode dan rasa estetika.
            </p>
            <p className="about-desc">
              Di balik layar aku merancang antarmuka web interaktif, simulasi
              jaringan, serta sistem yang fungsional. Di sisi lain, aku juga
              menuangkan imajinasi melalui ilustrasi digital dan fotografi —
              menangkap cerita yang tidak selalu bisa dijelaskan oleh barisan kode.
            </p>

            <div className="about-location-row">
              <MapPin size={15} />
              <span>{PROFILE.location}</span>
              <span className="about-loc-sep" aria-hidden="true">·</span>
              <span className="about-status-dot" aria-hidden="true" />
              <span>Available for collaboration</span>
            </div>

            <div className="about-tags-wrap">
              {IDENTITY_TAGS.map((tag) => (
                <span key={tag} className="about-tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 1. Education & Experience 2-Column Grid */}
        <div className="edu-exp-grid">
          <div className="edu-col">
            <h2 className="sub-heading">
              <GraduationCap size={20} className="sub-heading-icon" />
              <span>Education</span>
            </h2>
            <div className="timeline-stack">
              {EDUCATION.map((item) => (
                <article key={item.id} className="glass-info-card">
                  <div
                    className={`institution-crest ${item.badgeLogo ? 'has-logo' : ''}`}
                    style={{ '--crest-accent': item.badgeColor }}
                  >
                    {item.badgeLogo ? (
                      <img src={item.badgeLogo} alt={item.institution} />
                    ) : (
                      <span>{item.badgeText}</span>
                    )}
                  </div>
                  <div className="institution-meta">
                    <h3>{item.institution}</h3>
                    <p>{item.degree}</p>
                    <span>{item.period}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="exp-col">
            <h2 className="sub-heading">
              <Briefcase size={20} className="sub-heading-icon" />
              <span>Experience</span>
            </h2>
            <div className="timeline-stack">
              {EXPERIENCE.map((item) => (
                <article key={item.id} className="glass-info-card">
                  <div
                    className={`institution-crest ${item.badgeLogo ? 'has-logo' : ''}`}
                    style={{ '--crest-accent': item.badgeColor }}
                  >
                    {item.badgeLogo ? (
                      <img src={item.badgeLogo} alt={item.institution} />
                    ) : (
                      <span>{item.badgeText}</span>
                    )}
                  </div>
                  <div className="institution-meta">
                    <h3>{item.company}</h3>
                    <p>{item.role}</p>
                    <span>{item.period}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* 2. 3-Column Glowing Border-Beam Stat Cards */}
        <div className="stats-beam-grid">
          {STATS.map((stat, idx) => (
            <button
              key={stat.id}
              type="button"
              className="beam-card stat-beam-card"
              style={{ '--beam-delay': `${idx * -2.2}s` }}
              onClick={() => onSelectPortfolioTab(stat.targetTab)}
            >
              <div className="beam-border" aria-hidden="true" />
              <div className="beam-card-inner stat-card-inner">
                <div className="stat-top-row">
                  <span className="stat-icon-circle">
                    <StatIcon type={stat.icon} />
                  </span>
                  <span className="stat-big-number">{stat.count}</span>
                </div>
                <div className="stat-bottom-row">
                  <span className="stat-micro-title">{stat.label}</span>
                  <span className="stat-micro-sub">{stat.subtitle}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* 3. Music Banner Card ("A little music. A lot of ideas.") */}
        <div className="music-banner-card">
          <div className="music-copy">
            <h3 className="music-headline">
              <span>A little music.</span>
              <span className="music-headline-blue">A lot of ideas.</span>
            </h3>
            <p>
              Musik yang menemani prosesku mengubah logika kode, eksplorasi desain,
              dan tangkapan visual menjadi karya yang hidup.
            </p>
          </div>

          <div className="spotify-style-widget">
            <div className="sp-top">
              <img
                src={activeTrack.cover}
                alt={activeTrack.title}
                className="sp-cover"
              />
              <div className="sp-meta">
                <div className="sp-playlist-badge">
                  <Music2 size={12} />
                  <span>NgodingTime · RAS Audio</span>
                </div>
                <h4>{activeTrack.title}</h4>
                <p>{activeTrack.artist}</p>

                {/* Progress Bar */}
                <div
                  className="sp-progress-bar"
                  role="slider"
                  aria-label="Audio progress"
                  aria-valuenow={Math.round(progressPct)}
                  tabIndex={0}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = ((e.clientX - rect.left) / rect.width) * 100;
                    onSeekPct(Math.max(0, Math.min(100, pct)));
                  }}
                >
                  <div
                    className="sp-progress-fill"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="sp-times">
                  <span>{currentTimeLabel}</span>
                  <span>{durationLabel}</span>
                </div>
              </div>

              <div className="sp-controls">
                <button
                  type="button"
                  className="sp-ctrl-mini"
                  onClick={onPrevTrack}
                  aria-label="Lagu sebelumnya"
                >
                  <SkipBack size={15} />
                </button>
                <button
                  type="button"
                  className="sp-play-btn"
                  onClick={onTogglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button
                  type="button"
                  className="sp-ctrl-mini"
                  onClick={onNextTrack}
                  aria-label="Lagu berikutnya"
                >
                  <SkipForward size={15} />
                </button>
              </div>
            </div>

            <div className="sp-tracklist">
              {PLAYLIST_TRACKS.map((track, idx) => {
                const selected = idx === currentTrackIdx;
                return (
                  <button
                    key={track.id}
                    type="button"
                    className={`sp-track-row ${selected ? 'active' : ''}`}
                    onClick={() => onSelectTrack(idx)}
                  >
                    <span className="sp-track-num">
                      {selected && isPlaying ? (
                        <span className="eq-bars" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span className="sp-track-name">{track.title}</span>
                    <span className="sp-track-artist">{track.artist}</span>
                    <span className="sp-track-dur">{track.durationLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
