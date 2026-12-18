import React, { useState, useEffect } from 'react';
import {
  Code2,
  Image as ImageIcon,
  Award,
  Cpu,
  ArrowRight,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import {
  PROJECTS,
  GALLERY_ITEMS,
  CERTIFICATES_AND_SKILLS,
  TECH_STACK,
} from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';
import { TechLogo } from './TechIcons';

const TABS = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'gallery', label: 'Art & Photo', icon: ImageIcon },
  { id: 'certificates', label: 'Skills & Certs', icon: Award },
  { id: 'tech', label: 'Tech Stack', icon: Cpu },
];

export default function PortfolioSection({
  activeTab,
  onTabChange,
  onOpenProject,
}) {
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => galleryFilter === 'all' || item.category === galleryFilter
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % filteredGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx(
          (prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filteredGallery.length]);

  const activeLightboxItem =
    lightboxIdx !== null ? filteredGallery[lightboxIdx] : null;

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="section-container">
        {/* Stylized Display Header */}
        <div className="portfolio-header">
          <h2 className="portfolio-display-title" data-text="Portfolio">
            Portfolio
          </h2>
          <p className="portfolio-subtitle">
            Eksplorasi rekayasa perangkat lunak, arsitektur jaringan, ilustrasi
            digital, dan fotografi dalam satu ekosistem karya.
          </p>
        </div>

        {/* 4-Tab Segmented Switcher */}
        <div className="portfolio-tabs-wrap">
          <div className="portfolio-tabs" role="tablist">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`portfolio-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => onTabChange(tab.id)}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: PROJECTS (3-Column Glowing Border-Beam Cards) */}
        {activeTab === 'projects' && (
          <div className="projects-3col-grid fade-panel">
            {PROJECTS.map((proj, idx) => (
              <article
                key={proj.slug}
                className="beam-card project-beam-card"
                style={{ '--beam-delay': `${idx * -1.8}s` }}
              >
                <div className="beam-border" aria-hidden="true" />
                <div className="beam-card-inner project-card-inner">
                  <div
                    className="project-preview-frame"
                    onClick={() => onOpenProject(proj)}
                  >
                    <ProjectMockup type={proj.previewType} title={proj.title} />
                  </div>

                  <div className="project-card-body">
                    <h3>{proj.title}</h3>
                    <p>{proj.shortDesc}</p>

                    <div className="project-card-footer">
                      <button
                        type="button"
                        className="details-pill-btn"
                        onClick={() => onOpenProject(proj)}
                      >
                        <span>Details</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 2: ART & PHOTOGRAPHY GALLERY (All 13 Original Works + Lightbox) */}
        {activeTab === 'gallery' && (
          <div className="gallery-panel fade-panel">
            <div className="gallery-filter-pills">
              {[
                { id: 'all', label: 'All Works (13)' },
                { id: 'drawing', label: 'Digital Drawing (7)' },
                { id: 'photography', label: 'Photography (6)' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`sub-filter-pill ${
                    galleryFilter === f.id ? 'active' : ''
                  }`}
                  onClick={() => {
                    setGalleryFilter(f.id);
                    setLightboxIdx(null);
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="creative-gallery-grid">
              {filteredGallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="creative-art-card"
                  onClick={() => setLightboxIdx(idx)}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="creative-art-overlay">
                    <div>
                      <span className="creative-cat-tag">{item.category}</span>
                      <h4>{item.title}</h4>
                    </div>
                    <span className="creative-zoom-icon">
                      <ZoomIn size={17} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SKILLS & CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="certs-grid fade-panel">
            {CERTIFICATES_AND_SKILLS.map((cert, idx) => (
              <article
                key={cert.id}
                className="beam-card cert-beam-card"
                style={{ '--beam-delay': `${idx * -1.4}s` }}
              >
                <div className="beam-border" aria-hidden="true" />
                <div className="beam-card-inner cert-card-inner">
                  <div className="cert-top">
                    <span className="cert-cat-badge">{cert.category}</span>
                    <span className="cert-year">{cert.year}</span>
                  </div>
                  <h3>{cert.title}</h3>
                  <p className="cert-issuer">
                    <CheckCircle2 size={14} />
                    <span>{cert.issuer}</span>
                  </p>
                  <p className="cert-desc">{cert.desc}</p>
                  <div className="cert-bar-track">
                    <div
                      className="cert-bar-fill"
                      style={{ width: `${cert.level}%` }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 4: TECH STACK (6-Column Dark Glass Icon Grid) */}
        {activeTab === 'tech' && (
          <div className="tech-6col-grid fade-panel">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.id}
                className="tech-glass-tile"
                style={{ '--tech-glow': tech.color }}
              >
                <div className="tech-logo-wrap">
                  <TechLogo id={tech.id} size={40} />
                </div>
                <span className="tech-tile-label">{tech.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="lightbox-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lb-icon-btn lb-close-btn"
              onClick={() => setLightboxIdx(null)}
              aria-label="Tutup pratinjau"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lb-icon-btn lb-prev-btn"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + filteredGallery.length) %
                    filteredGallery.length
                )
              }
              aria-label="Sebelumnya"
            >
              <ChevronLeft size={22} />
            </button>

            <figure className="lb-figure">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
              />
              <figcaption>
                <span className="lb-badge">{activeLightboxItem.category}</span>
                <h3>{activeLightboxItem.title}</h3>
                <small>
                  {lightboxIdx + 1} / {filteredGallery.length}
                </small>
              </figcaption>
            </figure>

            <button
              type="button"
              className="lb-icon-btn lb-next-btn"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % filteredGallery.length)
              }
              aria-label="Berikutnya"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
