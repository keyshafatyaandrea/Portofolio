import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Certificates from './sections/Certificates';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show/hide the scroll-to-top button
  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.pageYOffset > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    
    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  // Parse appParams to auto-scroll to contact
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const appParams = params.get('appParams');
    if (appParams === 'contact') {
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          const headerOffset = 80;
          const elementPosition = contactSection.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 500); // Small timeout to ensure the DOM is fully painted
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky top split navigation */}
      <Header />

      {/* Main Single Page Sections */}
      <main style={{ flex: '1 0 auto' }}>
        <Hero />
        <About />
        <Certificates />
        <Projects />
        <Contact />
      </main>

      {/* Floating Scroll to Top Action */}
      {showScrollTop && (
        <button 
          onClick={scrollToTop} 
          className="scroll-to-top animate-fade-in"
          aria-label="Scroll to top"
          style={{
            borderWidth: 0,
            borderRadius: '4px',
            boxShadow: '0 4px 12px rgba(28,28,26,0.15)'
          }}
        >
          <ArrowUp size={20} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
