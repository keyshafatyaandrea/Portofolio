import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '4rem',
      padding: '4rem 0 6rem 0',
      flexWrap: 'wrap'
    }} className="hero-section section-container">

      {/* Left side: Editorial Image */}
      <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '380px',
          aspectRatio: '3 / 4',
          borderRadius: '4px',
          overflow: 'hidden',
          boxShadow: '0 12px 40px rgba(0,0,0,0.06)',
          border: '1px solid rgba(28, 28, 26, 0.08)'
        }}>
          <img
            src="/assets/profile.jpeg"
            alt="Keysha's Portrait"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Label Tag */}
          <span style={{
            position: 'absolute',
            top: '1.5rem',
            left: '1.5rem',
            color: 'var(--text-dark)',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '1.5rem',
            opacity: 0.8,
            textShadow: '0 2px 10px rgba(255,255,255,0.6)'
          }}>
          </span>
        </div>
      </div>

      {/* Right side: Typography & Actions */}
      <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.15em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase'
          }}>
            FULL-STACK DEVELOPER • WEB & MOBILE APPLICATIONS
          </span>

          <h1
            style={{
              fontSize: '5.5rem',
              lineHeight: '1.1',
              marginTop: '0.75rem',
              marginBottom: '1rem',
              position: 'relative',
              display: 'inline-block'
            }}
          >
            <span
              style={{
                fontStyle: 'italic',
                fontWeight: '400',
                color: '#654238' 
              }}
            >
              Portfolio
            </span>

            <div
              style={{
                width: '80px',
                height: '1px',
                backgroundColor: '#654238', 
                marginTop: '0.5rem'
              }}
            />
          </h1>
        </div>

        <p style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: '1.4rem',
          lineHeight: '1.5',
          color: 'var(--text-dark)',
          borderLeft: '2px solid var(--text-dark)',
          paddingLeft: '1.5rem'
        }}>
          "Building modern digital products that combine functionality, performance, and meaningful user experiences."
        </p>

        <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
          Passionate about creating responsive web and mobile applications through modern technologies. From frontend interfaces to backend systems, I enjoy transforming ideas into scalable, user-centered, and visually appealing digital solutions.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <button onClick={handleScrollToProjects} className="btn-solid">
            Discover More <ArrowRight size={14} />
          </button>
          <button onClick={handleScrollToContact} className="btn-outline">
            Get in Touch
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (max-width: 992px) {
          .hero-section {
            flex-direction: column;
            gap: 3rem;
            text-align: center;
          }
          .hero-section h1 {
            font-size: 4.5rem;
          }
          .hero-section p {
            text-align: left;
          }
          .hero-section div {
            align-items: center;
            justify-content: center;
          }
        }
      `}} />
    </section>
  );
}
