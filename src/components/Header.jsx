import React from 'react';

export default function Header() {
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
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
    <header className="header-sticky">
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '1.5rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap'
      }} className="header-inner">
        
        {/* Left Navigation */}
        <nav className="nav-group nav-left" style={{ display: 'flex', gap: '2rem', flex: 1 }}>
          <a 
            href="#about" 
            onClick={(e) => handleScroll(e, 'about')}
            style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}
            className="nav-link"
          >
            About
          </a>
          <a 
            href="#certificates" 
            onClick={(e) => handleScroll(e, 'certificates')}
            style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}
            className="nav-link"
          >
            Certificates
          </a>
        </nav>

        {/* Center Branding */}
        <div style={{ flex: '0 0 auto', textAlign: 'center' }} className="nav-logo-wrapper">
          <a 
            href="#hero" 
            onClick={(e) => handleScroll(e, 'hero')}
            style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: '1.75rem', 
              fontWeight: 500, 
              color: 'var(--text-dark)',
              letterSpacing: '-0.02em'
            }}
          >
            Keysha Fatya Andrea.
          </a>
        </div>

        {/* Right Navigation */}
        <nav className="nav-group nav-right" style={{ display: 'flex', gap: '2rem', flex: 1, justifyContent: 'flex-end' }}>
          <a 
            href="#projects" 
            onClick={(e) => handleScroll(e, 'projects')}
            style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}
            className="nav-link"
          >
            Projects
          </a>
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, 'contact')}
            style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}
            className="nav-link"
          >
            Contact
          </a>
        </nav>

      </div>

      {/* Styled rules for split navigation collapse */}
      <style dangerouslySetInnerHTML={{__html: `
        .nav-link {
          position: relative;
          color: var(--text-muted);
        }
        .nav-link:hover {
          color: var(--text-dark);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: var(--text-dark);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        @media (max-width: 768px) {
          .header-inner {
            flex-direction: column;
            gap: 1rem;
            padding: 1rem 1.5rem;
          }
          .nav-group {
            justify-content: center !important;
            flex: 0 0 100% !important;
            width: 100%;
            gap: 2.5rem !important;
          }
          .nav-left {
            order: 2;
          }
          .nav-logo-wrapper {
            order: 1;
            width: 100%;
          }
          .nav-right {
            order: 3;
          }
        }
      `}} />
    </header>
  );
}
