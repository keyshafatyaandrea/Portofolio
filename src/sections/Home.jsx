import React from 'react';
import BentoCard from '../components/BentoCard';
import { ArrowRight, Code, Palette, Sparkles, Award } from 'lucide-react';

const FigmaIcon = ({ size = 24, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M12 9h3.5a3.5 3.5 0 1 1-3.5 3.5V9z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
  </svg>
);

export default function Home({ setActiveTab }) {
  return (
    <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <div className="bento-grid">

        {/* Welcome Hero Card */}
        <BentoCard colSpan={2} rowSpan={2} dark={true}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', minHeight: '300px' }}>
            <div>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                opacity: 0.7
              }}>
                Welcome to my space
              </span>
              <h1
                style={{
                  fontSize: '3.5rem',
                  fontWeight: '700',
                  marginTop: '1rem',
                  color: '#6A453A !important',
                  fontFamily: 'var(--font-serif)'
                }}
              >
                Hi, I'm Keysha.
              </h1>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.1rem',
                marginTop: '1rem',
                opacity: 0.8,
                color: 'var(--secondary)',
                fontWeight: 300
              }}>
                Creative Web Developer & Designer. Building premium digital experiences with pixel-perfect details and fluid animations.
              </p>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <button
                onClick={() => setActiveTab('profile')}
                className="btn-secondary"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1rem',
                  padding: '0.85rem 1.75rem',
                  borderRadius: '12px'
                }}
              >
                Hire Me <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </BentoCard>

        {/* About Card */}
        <BentoCard colSpan={2} rowSpan={1}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', fontFamily: 'var(--font-serif)' }}>About Me</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--primary)', opacity: 0.8 }}>
              I combine engineering and visual design to create responsive websites that load fast, feel natural to interact with, and look exceptionally professional.
            </p>
          </div>
        </BentoCard>

        {/* Availability Status Card */}
        <BentoCard colSpan={1} rowSpan={1}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--neutral)', letterSpacing: '0.1em' }}>
              Availability
            </span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
                <span className="pulse-dot"></span>
                <span style={{ fontWeight: '600', fontSize: '1.05rem' }}>Available</span>
              </div>
              <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Ready for new freelance projects</p>
            </div>
          </div>
        </BentoCard>

        {/* Tech Stack Card */}
        <BentoCard colSpan={1} rowSpan={2}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--neutral)', letterSpacing: '0.1em' }}>
              Stack
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1.5rem 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code size={16} strokeWidth={2.5} style={{ color: 'var(--neutral)' }} />
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>React / Next JS</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Palette size={16} strokeWidth={2.5} style={{ color: 'var(--neutral)' }} />
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>CSS Modules</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FigmaIcon size={16} strokeWidth={2.5} style={{ color: 'var(--neutral)' }} />
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>UI / UX Design</span>
              </div>
            </div>
            <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Always learning new tools.</span>
          </div>
        </BentoCard>

        {/* Stats Card */}
        <BentoCard colSpan={2} rowSpan={1}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', height: '100%', minHeight: '100px' }}>
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>03+</h2>
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--neutral)', letterSpacing: '0.1em' }}>Years Exp</p>
            </div>
            <div style={{ width: '1px', height: '50px', backgroundColor: 'var(--tertiary)' }} />
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>15+</h2>
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--neutral)', letterSpacing: '0.1em' }}>Projects</p>
            </div>
            <div style={{ width: '1px', height: '50px', backgroundColor: 'var(--tertiary)' }} />
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>100%</h2>
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--neutral)', letterSpacing: '0.1em' }}>Happy Clients</p>
            </div>
          </div>
        </BentoCard>

        {/* Featured Project Card */}
        <BentoCard colSpan={2} rowSpan={2} dark={true}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', minHeight: '300px' }}>
            <div>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                opacity: 0.7,
                color: 'var(--secondary)'
              }}>
                Featured Project
              </span>
              <h2 style={{
                fontSize: '2.2rem',
                marginTop: '1rem',
                color: 'var(--secondary)',
                fontFamily: 'var(--font-serif)'
              }}>
                Aura — Minimalist E-Commerce
              </h2>
              <p style={{
                fontSize: '0.95rem',
                marginTop: '1rem',
                opacity: 0.8,
                color: 'var(--secondary)'
              }}>
                A full-stack, blazing fast ecommerce solution featuring premium animation components and seamless stripe checkout integration.
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
              <span style={{ fontSize: '0.85rem', opacity: 0.6, color: 'var(--secondary)' }}>React • Node.js • Stripe</span>
              <button
                onClick={() => setActiveTab('search')}
                className="btn-secondary"
                style={{
                  borderRadius: '50%',
                  width: '48px',
                  height: '48px',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </BentoCard>

        {/* Quick Contact Card */}
        <BentoCard colSpan={1} rowSpan={1}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--neutral)', letterSpacing: '0.1em' }}>
              Let's Connect
            </span>
            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', marginTop: '0.5rem' }}>Have an idea?</h3>
            <button
              onClick={() => setActiveTab('profile')}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', borderRadius: '12px', padding: '0.6rem 1rem' }}
            >
              Contact Me
            </button>
          </div>
        </BentoCard>

      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .pulse-dot {
          width: 8px;
          height: 8px;
          background-color: #2b8a3e;
          border-radius: 50%;
          display: inline-block;
          animation: pulse 1.8s infinite ease-in-out;
        }
        @keyframes pulse {
          0% { transform: scale(0.9); opacity: 0.6; box-shadow: 0 0 0 0 rgba(43, 138, 62, 0.7); }
          50% { transform: scale(1.1); opacity: 1; box-shadow: 0 0 0 8px rgba(43, 138, 62, 0); }
          100% { transform: scale(0.9); opacity: 0.6; box-shadow: 0 0 0 0 rgba(43, 138, 62, 0); }
        }
      `}} />
    </div>
  );
}
