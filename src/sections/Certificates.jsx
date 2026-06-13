import React, { useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
//  Tambah / hapus sertifikat di sini.
//  Taruh foto sertifikat di folder: public/assets/
//  Contoh: public/assets/cert1.jpg  → image: '/assets/cert1.jpg'
// ─────────────────────────────────────────────────────────────────────────────
const CERTIFICATES = [
  {
    id: 1,
    image: '/assets/sertif1.png',   
    title: 'Dicoding - Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding',
    year: '2024',
  },
];

export default function Certificates() {
  const [lightbox, setLightbox] = useState(null); // null | index

  const openLightbox  = (idx) => setLightbox(idx);
  const closeLightbox = ()    => setLightbox(null);
  const prevImg = () => setLightbox((lightbox - 1 + CERTIFICATES.length) % CERTIFICATES.length);
  const nextImg = () => setLightbox((lightbox + 1) % CERTIFICATES.length);

  return (
    <section id="certificates" className="certificates-section section-container">

      {/* ── Header ── */}
      <div className="cert-header">
        <div>
          <h2 className="cert-title">Certificates</h2>
          <div className="cert-title-bar" />
        </div>
        <span className="cert-subtitle">VERIFIABLE QUALIFICATIONS</span>
      </div>

      {/* ── Photo Grid ── */}
      <div className="cert-grid">
        {CERTIFICATES.map((cert, idx) => (
          <div
            key={cert.id}
            className="cert-item"
            onClick={() => openLightbox(idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && openLightbox(idx)}
            aria-label={`View certificate: ${cert.title}`}
          >
            {/* Photo */}
            <div className="cert-img-wrap">
              <img
                src={cert.image}
                alt={cert.title}
                className="cert-img"
                onError={(e) => {
                  // Tampilkan placeholder kalau foto belum ada
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* Placeholder kalau foto belum di-upload */}
              <div className="cert-placeholder">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                  <path d="m7 9 3 3 5-5" />
                </svg>
                <span>Foto belum diupload</span>
              </div>

              {/* Hover zoom icon */}
              <div className="cert-overlay">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
                </svg>
              </div>
            </div>

            {/* Caption */}
            <div className="cert-caption">
              <span className="cert-year">{cert.year}</span>
              <div>
                <h3 className="cert-name">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>

            {/* Close */}
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Image */}
            <img
              src={CERTIFICATES[lightbox].image}
              alt={CERTIFICATES[lightbox].title}
              className="lightbox-img"
            />

            {/* Caption */}
            <div className="lightbox-caption">
              <span className="lightbox-title">{CERTIFICATES[lightbox].title}</span>
              <span className="lightbox-meta">{CERTIFICATES[lightbox].issuer} · {CERTIFICATES[lightbox].year}</span>
            </div>

            {/* Prev / Next */}
            {CERTIFICATES.length > 1 && (
              <>
                <button className="lightbox-nav lightbox-nav--prev" onClick={prevImg} aria-label="Previous">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button className="lightbox-nav lightbox-nav--next" onClick={nextImg} aria-label="Next">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </>
            )}

            {/* Dots */}
            <div className="lightbox-dots">
              {CERTIFICATES.map((_, i) => (
                <button
                  key={i}
                  className={`lightbox-dot ${i === lightbox ? 'lightbox-dot--active' : ''}`}
                  onClick={() => setLightbox(i)}
                  aria-label={`Go to certificate ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        /* Header */
        .cert-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          border-bottom: 1px solid var(--line-light);
          padding-bottom: 1.5rem;
          margin-bottom: 3.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .cert-title {
          font-family: var(--font-serif);
          font-size: clamp(2rem, 5vw, 3rem);
          color: var(--text-dark);
          display: inline-block;
        }
        .cert-title-bar {
          width: 60px;
          height: 2px;
          background: var(--text-dark);
          margin-top: 0.3rem;
        }
        .cert-subtitle {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }

        /* Grid */
        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }

        /* Item */
        .cert-item {
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          outline: none;
        }
        .cert-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 4px;
          overflow: hidden;
          background: #EAEAE6;
          border: 1px solid var(--line-light);
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }
        .cert-item:hover .cert-img-wrap,
        .cert-item:focus .cert-img-wrap {
          box-shadow: 0 12px 32px rgba(28,28,26,0.1);
          transform: translateY(-3px);
        }
        .cert-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16,1,0.3,1);
        }
        .cert-item:hover .cert-img {
          transform: scale(1.03);
        }

        /* Placeholder */
        .cert-placeholder {
          display: none;
          width: 100%;
          height: 100%;
          position: absolute;
          inset: 0;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          color: var(--text-muted);
          font-size: 0.75rem;
          font-family: var(--font-sans);
          background: #F0EFEB;
          border: 2px dashed var(--line-medium);
        }

        /* Overlay */
        .cert-overlay {
          position: absolute;
          inset: 0;
          background: rgba(28, 28, 26, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          backdrop-filter: blur(2px);
        }
        .cert-item:hover .cert-overlay,
        .cert-item:focus .cert-overlay {
          opacity: 1;
        }

        /* Caption */
        .cert-caption {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .cert-year {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          white-space: nowrap;
          padding-top: 0.2rem;
        }
        .cert-name {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          color: var(--text-dark);
          font-weight: 500;
          margin-bottom: 0.2rem;
        }
        .cert-issuer {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Lightbox */
        .lightbox-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(13, 13, 11, 0.85);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          backdrop-filter: blur(6px);
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .lightbox-box {
          position: relative;
          background: var(--white);
          border-radius: 4px;
          max-width: min(860px, 95vw);
          width: 100%;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,0,0,0.4);
          animation: slideUp 0.25s ease;
        }
        @keyframes slideUp {
          from { transform: translateY(16px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .lightbox-img {
          width: 100%;
          max-height: 70vh;
          object-fit: contain;
          display: block;
          background: #F5F4F0;
        }
        .lightbox-caption {
          padding: 1rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          border-top: 1px solid var(--line-light);
          flex-wrap: wrap;
        }
        .lightbox-title {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          color: var(--text-dark);
        }
        .lightbox-meta {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-family: var(--font-sans);
        }

        /* Close button */
        .lightbox-close {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: rgba(250,249,246,0.9);
          border: 1px solid var(--line-light);
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-dark);
          transition: background 0.2s ease;
          z-index: 2;
        }
        .lightbox-close:hover { background: var(--white); }

        /* Nav buttons */
        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(250,249,246,0.9);
          border: 1px solid var(--line-light);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-dark);
          transition: background 0.2s ease;
        }
        .lightbox-nav:hover { background: var(--white); }
        .lightbox-nav--prev { left: 0.75rem; }
        .lightbox-nav--next { right: 0.75rem; }

        /* Dots */
        .lightbox-dots {
          display: flex;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.75rem;
          border-top: 1px solid var(--line-light);
        }
        .lightbox-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--line-medium);
          border: none;
          cursor: pointer;
          transition: background 0.2s ease;
          padding: 0;
        }
        .lightbox-dot--active {
          background: var(--text-dark);
        }

        /* Responsive */
        @media (max-width: 640px) {
          .cert-grid { grid-template-columns: 1fr 1fr; gap: 1.25rem; }
        }
        @media (max-width: 420px) {
          .cert-grid { grid-template-columns: 1fr; }
        }
      `}} />
    </section>
  );
}
