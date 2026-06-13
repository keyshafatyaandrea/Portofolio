import React from 'react';

export default function About() {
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

  return (
    <section id="about" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '4rem',
      flexWrap: 'wrap'
    }} className="about-section section-container">
      
      {/* Left side: Polaroid workspace layout */}
      <div style={{ 
        flex: '1 1 400px', 
        display: 'flex', 
        justifyContent: 'center', 
        position: 'relative',
        padding: '2rem 0'
      }} className="about-left">
        
        {/* Polaroid container */}
        <div className="polaroid-frame" style={{ transform: 'rotate(-2deg)' }}>
          <div style={{
            width: '100%',
            aspectRatio: '1 / 1',
            backgroundColor: '#EAEAEA',
            overflow: 'hidden'
          }}>
            <img 
              src="/assets/profile2.png" 
              alt="Keysha's workspace" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>

        </div>
      </div>

      {/* Right side: Biography */}
      <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <span style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '1.2rem',
            color: 'var(--text-muted)'
          }}>
            About me
          </span>
          <h2 style={{
            fontSize: '2.5rem',
            lineHeight: '1.2',
            textTransform: 'uppercase',
            marginTop: '0.5rem',
            color: 'var(--text-dark)',
            fontFamily: 'var(--font-serif)'
          }}>
            Hi, I'm Keysha
          </h2>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.85rem',
          fontWeight: '700',
          lineHeight: '1.5',
          letterSpacing: '0.08em',
          color: 'var(--text-dark)',
          textTransform: 'uppercase',
          borderBottom: '1.5px solid var(--text-dark)',
          paddingBottom: '1rem'
        }}>
         SOFTWARE AND GAME DEVELOPMENT STUDENT SPECIALIZING IN WEB AND MOBILE APPLICATION DEVELOPMENT.
        </h3>

        <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-muted)' }}>
         I'm Keysha Fatya Andrea, a Software and Game Development student at SMK Wikrama Bogor with a strong passion for technology and digital innovation. Throughout my learning journey, I have worked on various frontend, backend, and design projects that have strengthened both my technical and creative skills. I am proficient in React.js, Laravel, HTML, CSS, PHP, Express.js, and Flutter, and I enjoy building modern, responsive, and user-focused applications. My goal is to continuously grow as a developer while creating impactful solutions that solve real-world problems.
        </p>

        <div style={{ marginTop: '1rem' }}>
          <button onClick={handleScrollToContact} className="btn-outline">
            Let's Collaborate
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 992px) {
          .about-section {
            flex-direction: column;
            gap: 3rem;
          }
          .about-left {
            order: 1;
          }
          .about-section div {
            align-items: center;
          }
        }
      `}} />
    </section>
  );
}
