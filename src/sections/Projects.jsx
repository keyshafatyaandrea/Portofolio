import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Globe, Smartphone, Palette } from 'lucide-react';

// Custom Github icon (lucide-react version compatibility)
const GithubIcon = ({ size = 11 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// ─── Project Data ────────────────────────────────────────────────────────────
// category must match one of: "WEBSITE" | "MOBILE" | "DESIGN"
const PROJECTS_DATA = [
  {
    id: 1,
    title: "Drappely - Cashier",
    category: "WEBSITE",
    tag: "CASHIERS",
    image: "/assets/projectphoto1.png",
    description: "Where fashion meets efficiency. Drappely is a modern cashier and inventory system built to help clothing stores manage sales, stock, and customer transactions with ease.",
    githubUrl: "https://github.com/keyshafatyaandrea/Drappely-FE",
    year: "2026"
  },
  {
    id: 2,
    title: "Snappy Pages - Magazine",
    category: "WEBSITE",
    tag: "MAGAZINE",
    image: "/assets/projectphoto2.png",
    description: "A modern digital magazine platform delivering insightful stories, trending topics, and engaging content through a clean and immersive reading experience.",
    liveUrl: "http://127.0.0.1:8000/",
    githubUrl: "https://github.com/keyshafatyaandrea/Snappy-Pages",
    year: "2025"
  },
  {
    id: 3,
    title: "Drappely - E Commerce",
    category: "DESIGN",
    tag: "E - COMMERCE",
    image: "/assets/projectphoto3.png",
    description: "A bi-annual editorial design project covering fashion & lifestyle. Black & white composition, avant-garde grid systems, and typographic-driven storytelling.",
    liveUrl: "https://www.figma.com/design/SIl4TZSjOjVDaQLYwVo0e4/Untitled?node-id=0-1&t=bnBeWHW9IYfspQFY-1",
    year: "2025"
  }
];

const FILTER_CATEGORIES = [
  { id: "ALL",     label: "All Projects", icon: null },
  { id: "WEBSITE", label: "Website",      icon: Globe },
  { id: "MOBILE",  label: "Mobile",       icon: Smartphone },
  { id: "DESIGN",  label: "Design",       icon: Palette },
];

// ─── Component ───────────────────────────────────────────────────────────────
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [visible, setVisible] = useState({});
  const cardRefs = useRef([]);

  const filteredProjects = PROJECTS_DATA.filter(proj =>
    activeCategory === "ALL" || proj.category === activeCategory
  );

  // Intersection Observer for scroll-reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setVisible(v => ({ ...v, [e.target.dataset.id]: true }));
        });
      },
      { threshold: 0.1 }
    );
    cardRefs.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, [filteredProjects]);

  // Reset visibility when filter changes
  useEffect(() => {
    setVisible({});
  }, [activeCategory]);

  return (
    <section id="projects" className="projects-section section-container">

      {/* ── Section Header ── */}
      <div className="projects-header">
        <div>
          <h2 className="projects-title">Projects</h2>
          <span className="projects-subtitle">2024 - 2026</span>
        </div>
      </div>

      {/* ── Filter Tabs ── */}
      <div className="filter-tabs-wrapper" role="tablist" aria-label="Filter projects by category">
        {FILTER_CATEGORIES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={activeCategory === id}
            onClick={() => setActiveCategory(id)}
            className={`filter-tab ${activeCategory === id ? 'filter-tab--active' : ''}`}
          >
            {Icon && <Icon size={13} strokeWidth={2} />}
            {label}
            {activeCategory === id && <span className="filter-tab__dot" />}
          </button>
        ))}
        {/* animated sliding indicator */}
        <div className="filter-tab-line" />
      </div>

      {/* ── Projects Grid ── */}
      {filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map((project, i) => (
            <article
              key={project.id}
              ref={el => (cardRefs.current[i] = el)}
              data-id={project.id}
              className={`project-card ${visible[project.id] ? 'project-card--visible' : ''}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Image */}
              <div className="project-image-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                {/* Hover Overlay */}
                <div className="project-overlay">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-overlay-btn"
                    aria-label={`View ${project.title}`}
                  >
                    View Project <ExternalLink size={13} />
                  </a>
                </div>
                {/* Category badge */}
                <span className="project-badge">{project.tag}</span>
              </div>

              {/* Meta */}
              <div className="project-meta">
                <div className="project-meta-top">
                  <h3 className="project-name">{project.title}</h3>
                  <span className="project-year">{project.year}</span>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-link"
                    >
                      View Project <ExternalLink size={11} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action-link project-action-link--muted"
                    >
                      GitHub <GithubIcon size={11} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="projects-empty">
          <p>No projects in this category yet — check back soon!</p>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        /* ── Header ── */
        .projects-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          border-bottom: 1px solid var(--line-light);
          padding-bottom: 1.5rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .projects-title {
          font-size: clamp(2.2rem, 5vw, 3.2rem);
          font-family: var(--font-serif);
          color: var(--text-dark);
          margin-bottom: 0.25rem;
        }
        .projects-subtitle {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .projects-tagline {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 1.4rem;
          color: var(--text-muted);
        }

        /* ── Filter Tabs ── */
        .filter-tabs-wrapper {
          display: flex;
          align-items: center;
          gap: 0;
          margin-bottom: 3.5rem;
          border-bottom: 1px solid var(--line-light);
          position: relative;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .filter-tabs-wrapper::-webkit-scrollbar { display: none; }
        .filter-tab {
          background: none;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-sans);
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          padding: 0.75rem 1.5rem;
          cursor: pointer;
          position: relative;
          transition: color 0.2s ease;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .filter-tab:first-child { padding-left: 0; }
        .filter-tab:hover { color: var(--text-dark); }
        .filter-tab--active {
          color: var(--text-dark);
        }
        .filter-tab--active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background-color: var(--text-dark);
          border-radius: 1px;
        }
        .filter-tab:first-child.filter-tab--active::after { left: 0; }
        .filter-tab__dot { display: none; }

        /* ── Projects Grid ── */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 3rem 2.5rem;
        }

        /* ── Project Card ── */
        .project-card {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .project-card--visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Image */
        .project-image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 3px;
          overflow: hidden;
          background: #E8E6E0;
          border: 1px solid var(--line-light);
        }
        .project-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(100%) contrast(108%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          display: block;
        }
        .project-image-wrap:hover .project-image {
          transform: scale(1.04);
          filter: grayscale(20%) contrast(105%);
        }

        /* Hover overlay */
        .project-overlay {
          position: absolute;
          inset: 0;
          background: rgba(28, 28, 26, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.35s ease;
          backdrop-filter: blur(2px);
        }
        .project-image-wrap:hover .project-overlay { opacity: 1; }
        .project-overlay-btn {
          background: var(--bg-cream);
          color: var(--text-dark);
          border: 1px solid rgba(28,28,26,0.15);
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.7rem 1.5rem;
          border-radius: 2px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
          text-decoration: none;
        }
        .project-overlay-btn:hover {
          background: var(--white);
          transform: scale(1.03);
        }

        /* Badge */
        .project-badge {
          position: absolute;
          top: 0.85rem;
          left: 0.85rem;
          background: rgba(250, 249, 246, 0.92);
          color: var(--text-dark);
          font-family: var(--font-sans);
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          padding: 0.22rem 0.55rem;
          border-radius: 2px;
          border: 1px solid rgba(28,28,26,0.12);
        }

        /* Meta */
        .project-meta {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .project-meta-top {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 0.5rem;
          border-bottom: 0.5px solid var(--line-light);
          padding-bottom: 0.6rem;
          flex-wrap: wrap;
        }
        .project-name {
          font-family: var(--font-serif);
          font-size: 1.6rem;
          color: var(--text-dark);
          font-weight: 500;
        }
        .project-year {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          white-space: nowrap;
        }
        .project-desc {
          font-size: 0.88rem;
          line-height: 1.72;
          color: var(--text-muted);
        }

        /* Actions */
        .project-actions {
          display: flex;
          gap: 1.5rem;
          margin-top: 0.25rem;
          flex-wrap: wrap;
        }
        .project-action-link {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: var(--text-dark);
          text-decoration: none;
          position: relative;
          transition: opacity 0.2s ease;
        }
        .project-action-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: currentColor;
          transition: width 0.25s ease;
        }
        .project-action-link:hover::after { width: 100%; }
        .project-action-link--muted { color: var(--text-muted); }

        /* Empty */
        .projects-empty {
          text-align: center;
          padding: 5rem 0;
          color: var(--text-muted);
          font-style: italic;
          font-family: var(--font-serif);
          font-size: 1.1rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .filter-tab {
            padding: 0.65rem 1rem;
            font-size: 0.72rem;
          }
        }
        @media (max-width: 480px) {
          .projects-tagline { display: none; }
          .filter-tab { padding: 0.6rem 0.75rem; }
        }
      `}} />
    </section>
  );
}
