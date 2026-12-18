import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Github,
  CheckCircle2,
} from 'lucide-react';
import ProjectMockup from './ProjectMockup';
import { TechLogo } from './TechIcons';

export default function ProjectDetailView({ project, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project]);

  if (!project) return null;

  return (
    <section className="project-detail-page fade-panel">
      <div className="section-container">
        {/* Breadcrumb Row matching reference video */}
        <div className="detail-breadcrumb-bar">
          <button
            type="button"
            className="back-pill-btn"
            onClick={onBack}
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>

          <div className="breadcrumb-trail">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={onBack}
            >
              Projects
            </button>
            <ChevronRight size={14} />
            <span className="breadcrumb-current">{project.title}</span>
          </div>
        </div>

        {/* 2-Column Detail Split */}
        <div className="detail-split-grid">
          <div className="detail-left">
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-description">{project.fullDesc}</p>

            {project.highlights && project.highlights.length > 0 && (
              <ul className="detail-highlights">
                {project.highlights.map((pt, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="detail-tech-block">
              <h2 className="detail-tech-heading">Technologies Used</h2>
              <div className="detail-tech-pills">
                {project.technologies.map((tech) => (
                  <span key={tech} className="detail-tech-pill">
                    <TechLogo id={tech} size={18} />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-actions">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="btn-primary-blue"
                  onClick={(e) => {
                    if (project.demoUrl.startsWith('#')) {
                      e.preventDefault();
                      onBack();
                    }
                  }}
                >
                  <span>Live Preview</span>
                  <ExternalLink size={16} />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary-glass"
                >
                  <Github size={16} />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </div>

          <div className="detail-right">
            <div className="beam-card detail-preview-card">
              <div className="beam-border" aria-hidden="true" />
              <div className="beam-card-inner detail-preview-inner">
                <ProjectMockup
                  type={project.previewType}
                  title={project.title}
                  large
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
