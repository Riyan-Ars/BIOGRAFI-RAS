import React from 'react';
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
} from 'lucide-react';
import {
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

  return (
    <section id="about" className="about-section">
      <div className="section-container">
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
                    className="institution-crest"
                    style={{ '--crest-accent': item.badgeColor }}
                  >
                    <span>{item.badgeText}</span>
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
                    className="institution-crest"
                    style={{ '--crest-accent': item.badgeColor }}
                  >
                    <span>{item.badgeText}</span>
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
