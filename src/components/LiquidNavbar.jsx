import React, { useMemo } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export default function LiquidNavbar({
  activeSection,
  onNavigate,
  isPlaying,
  onToggleAudio,
}) {
  // Generate subtle edge-refraction displacement data URI for Liquid Glass effect
  const displacementMapUrl = useMemo(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="64" viewBox="0 0 320 64">
      <defs>
        <radialGradient id="edgeLens" cx="50%" cy="50%" r="54%">
          <stop offset="0%" stop-color="rgb(128,128,128)" />
          <stop offset="72%" stop-color="rgb(128,128,128)" />
          <stop offset="92%" stop-color="rgb(185,95,128)" />
          <stop offset="100%" stop-color="rgb(80,165,128)" />
        </radialGradient>
      </defs>
      <rect width="320" height="64" rx="32" fill="url(#edgeLens)" />
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }, []);

  return (
    <>
      <svg className="liquid-svg-defs" aria-hidden="true">
        <defs>
          <filter
            id="liquid-glass-refraction"
            x="-10%"
            y="-20%"
            width="120%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={displacementMapUrl}
              result="lensMap"
              preserveAspectRatio="none"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="lensMap"
              scale="14"
              xChannelSelector="R"
              yChannelSelector="G"
              result="refracted"
            />
            <feGaussianBlur in="refracted" stdDeviation="1.4" result="frosted" />
            <feComposite in="frosted" in2="SourceGraphic" operator="over" />
          </filter>
        </defs>
      </svg>

      <header className="liquid-nav-wrapper">
        <nav className="liquid-nav-pill" aria-label="Main navigation">
          <div className="liquid-nav-sheen" aria-hidden="true" />

          <button
            type="button"
            className="liquid-brand-btn"
            onClick={() => onNavigate('home')}
            aria-label="Riyan Arya Syahputra Home"
            title="Riyan Arya Syahputra"
          >
            <img src="./images/logo-light.png" alt="RAS Logo" className="liquid-brand-logo" />
          </button>

          <span className="liquid-nav-divider" aria-hidden="true" />

          <ul className="liquid-nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`liquid-nav-btn ${isActive ? 'active' : ''}`}
                    onClick={() => onNavigate(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <span className="liquid-nav-divider" aria-hidden="true" />

          <button
            type="button"
            className={`liquid-audio-btn ${isPlaying ? 'playing' : ''}`}
            onClick={onToggleAudio}
            aria-label={isPlaying ? 'Matikan musik latar' : 'Putar musik latar'}
            title={isPlaying ? 'Pause Musik' : 'Putar Musik'}
          >
            {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
            {isPlaying && <span className="audio-pulse-ring" aria-hidden="true" />}
          </button>
        </nav>
      </header>
    </>
  );
}
