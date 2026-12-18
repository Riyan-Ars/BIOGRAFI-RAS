import React from 'react';
import { ArrowRight, Send, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Lanyard3D from './Lanyard3D';

export default function HeroSection({ onNavigate, dropLanyard = true }) {
  return (
    <section id="home" className="hero-section">
      {/* Full-bleed 3D Lanyard Canvas Overlay — drops from top after Splashscreen */}
      <Lanyard3D dropNow={dropLanyard} />

      <div className="section-container hero-grid">
        {/* Left Column: Intro, Bio, Dual CTAs & FIND ME */}
        <div className={`hero-left ${dropLanyard ? 'hero-entered' : 'hero-waiting'}`}>
          <div className="hero-role-pill">
            <span className="role-dot" />
            <span>{PROFILE.fullName} · Creative Technologist</span>
          </div>

          <h1 className="hero-heading">
            <span className="hero-heading-accent">{PROFILE.heroTitleTop}</span>
            <span className="hero-heading-white">{PROFILE.heroTitleBottom}</span>
          </h1>

          <p className="hero-bio">{PROFILE.heroBio}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary-blue"
              onClick={() => onNavigate('portfolio')}
            >
              <span>Lihat Projek</span>
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="btn-secondary-glass"
              onClick={() => onNavigate('contact')}
            >
              <span>Hubungi Saya</span>
              <Send size={15} />
            </button>
          </div>

          <div className="hero-find-me">
            <span className="find-me-label">FIND ME</span>
            <div className="find-me-icons">
              <a
                href="https://github.com/Riyan-Ars"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Riyan-Ars"
                title="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.instagram.com/rynars.12?igsh=NWNkY3JmNmMxa2lu"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @rynars.12"
                title="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/riyan-arya-syahputra-83b8b6290"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Riyan Arya Syahputra"
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Riyan"
                title={PROFILE.email}
              >
                <Mail size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column Spacer for resting 3D Lanyard position */}
        <div className="hero-right-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}
