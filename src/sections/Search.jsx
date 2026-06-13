import React, { useState } from 'react';
import { Search as SearchIcon, X, ExternalLink, Tag } from 'lucide-react';
import BentoCard from '../components/BentoCard';

const PROJECTS = [
  {
    id: 1,
    title: "Aura — Minimalist E-Commerce",
    category: "Web Dev",
    tags: ["React", "Node.js", "Stripe", "CSS Modules"],
    description: "A full-stack ecommerce solution built for luxury apparel brands. Featuring seamless page transitions, instant search, dynamic cart drawer, and custom Stripe API integrations.",
    year: "2024",
    link: "#"
  },
  {
    id: 2,
    title: "Zenith — Mobile Banking App",
    category: "UI/UX",
    tags: ["Figma", "User Research", "Prototyping"],
    description: "An intuitive mobile banking application focused on accessibility, simplified savings goals tracking, and sleek dark mode UI. Designed based on multiple iterations of user feedback.",
    year: "2024",
    link: "#"
  },
  {
    id: 3,
    title: "Abstract Fluidics",
    category: "Motion Design",
    tags: ["Three.js", "WebGL", "CSS Canvas"],
    description: "An experimental creative coding project showcasing interactive 3D fluid simulations and canvas particles responding to mouse movement and scroll gestures.",
    year: "2023",
    link: "#"
  },
  {
    id: 4,
    title: "Bento Portfolio Template",
    category: "Web Dev",
    tags: ["React JS", "Vite", "Vanilla CSS"],
    description: "A premium open-source personal website template designed using a clean, modern Bento grid architecture and premium typography.",
    year: "2024",
    link: "#"
  },
  {
    id: 5,
    title: "Vesper Brand Identity",
    category: "Branding",
    tags: ["Logo Design", "Guidelines", "Asset Pack"],
    description: "Complete visual redesign for Vesper Architects. Created a sophisticated, typographic logo and corporate branding assets aligning with modern minimalist architectures.",
    year: "2023",
    link: "#"
  },
  {
    id: 6,
    title: "Nova Crypto Dashboard",
    category: "UI/UX",
    tags: ["Dashboard Design", "Data Viz", "Figma"],
    description: "A real-time financial tracking dashboard for Web3 and cryptocurrency assets, displaying live charts, complex transaction lists, and gas price estimation tools.",
    year: "2024",
    link: "#"
  }
];

const CATEGORIES = ["All", "Web Dev", "UI/UX", "Motion Design", "Branding"];

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = PROJECTS.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
      
      {/* Page Header */}
      <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
        <span style={{ 
          fontFamily: 'var(--font-sans)', 
          fontSize: '0.85rem', 
          textTransform: 'uppercase', 
          letterSpacing: '0.15em',
          color: 'var(--neutral)'
        }}>
          Explore
        </span>
        <h1 style={{ fontSize: '3rem', marginTop: '0.5rem', fontFamily: 'var(--font-serif)' }}>Projects & Works</h1>
      </div>

      {/* Interactive Search Bar matching style guide */}
      <div style={{ 
        position: 'relative', 
        maxWidth: '600px', 
        margin: '0 auto 2rem auto',
        backgroundColor: '#EAEAEA',
        borderRadius: '12px',
        border: '1.5px solid transparent',
        transition: 'var(--transition-smooth)',
        display: 'flex',
        alignItems: 'center',
        padding: '0.25rem 0.75rem'
      }} className="search-bar-wrapper">
        <SearchIcon size={20} style={{ color: 'var(--neutral)', marginRight: '0.75rem' }} />
        <input 
          type="text" 
          placeholder="Search projects or skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            padding: '0.75rem 0',
            fontSize: '1rem',
            fontFamily: 'var(--font-sans)',
            color: 'var(--primary)'
          }}
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <X size={18} style={{ color: 'var(--neutral)' }} />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        flexWrap: 'wrap', 
        gap: '0.75rem', 
        marginBottom: '3rem' 
      }}>
        {CATEGORIES.map(category => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                backgroundColor: isActive ? 'var(--primary)' : 'var(--white)',
                color: isActive ? 'var(--secondary)' : 'var(--primary)',
                border: '1px solid rgba(26, 26, 26, 0.08)',
                borderRadius: '20px',
                padding: '0.5rem 1.25rem',
                cursor: 'pointer',
                fontFamily: 'var(--font-serif)',
                fontSize: '0.9rem',
                transition: 'var(--transition-smooth)',
                boxShadow: isActive ? 'none' : '0 2px 8px rgba(0,0,0,0.02)'
              }}
              className="filter-pill"
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="bento-grid">
          {filteredProjects.map((project) => (
            <BentoCard 
              key={project.id} 
              colSpan={2} 
              rowSpan={1}
              onClick={() => setSelectedProject(project)}
              className="clickable-project"
              style={{ cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', minHeight: '180px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      backgroundColor: 'rgba(26, 26, 26, 0.05)', 
                      padding: '2px 8px', 
                      borderRadius: '10px',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: '500'
                    }}>
                      {project.category}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--neutral)' }}>{project.year}</span>
                  </div>
                  <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', marginBottom: '0.75rem' }}>{project.title}</h3>
                  <p style={{ 
                    fontSize: '0.85rem', 
                    opacity: 0.8, 
                    display: '-webkit-box',
                    WebkitLineClamp: '2',
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {project.description}
                  </p>
                </div>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '1rem' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{ 
                      fontSize: '0.7rem', 
                      color: 'var(--neutral)',
                      fontFamily: 'var(--font-sans)',
                      border: '1px solid rgba(26, 26, 26, 0.08)',
                      padding: '1px 6px',
                      borderRadius: '4px'
                    }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 0', opacity: 0.7 }}>
          <p>No projects match your search query or filters.</p>
        </div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-content animate-fade-in" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--neutral)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Tag size={14} /> {selectedProject.category} • {selectedProject.year}
              </span>
              <button 
                onClick={() => setSelectedProject(null)}
                style={{ 
                  background: 'transparent', 
                  border: 'none', 
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(26, 26, 26, 0.05)'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>{selectedProject.title}</h2>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1.5rem', opacity: 0.9 }}>
              {selectedProject.description}
            </p>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>Technologies Used</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {selectedProject.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '0.8rem',
                    backgroundColor: 'var(--secondary)',
                    color: 'var(--primary)',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    border: '1px solid rgba(26,26,26,0.05)'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <a 
                href={selectedProject.link} 
                target="_blank" 
                rel="noreferrer" 
                className="btn-primary"
                style={{ textDecoration: 'none', flex: 1, justifyContent: 'center' }}
              >
                View Live Demo <ExternalLink size={16} />
              </a>
              <button 
                onClick={() => setSelectedProject(null)} 
                className="btn-outlined"
                style={{ flex: 1 }}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Styled interactive elements for this page */}
      <style dangerouslySetInnerHTML={{__html: `
        .search-bar-wrapper:focus-within {
          border-color: var(--primary);
          background-color: var(--white);
          box-shadow: 0 4px 12px rgba(26, 26, 26, 0.04);
        }
        .filter-pill:hover {
          transform: translateY(-1px);
          border-color: var(--primary);
        }
        .clickable-project {
          cursor: pointer;
        }
        .clickable-project:active {
          transform: scale(0.98);
        }
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(26, 26, 26, 0.4);
          backdrop-filter: blur(4px);
          display: flex;
          alignItems: center;
          justify-content: center;
          z-index: 1000;
          padding: 1.5rem;
        }
        .modal-content {
          background-color: var(--white);
          border-radius: 24px;
          padding: 2.25rem;
          max-width: 600px;
          width: 100%;
          border: 1px solid rgba(26, 26, 26, 0.08);
          box-shadow: 0 20px 48px rgba(0,0,0,0.15);
        }
      `}} />
    </div>
  );
}
