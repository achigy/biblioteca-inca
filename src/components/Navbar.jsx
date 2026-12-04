import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, HeartHandshake } from 'lucide-react';

export default function Navbar({ currentPage = 'home' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const solidHeader = isScrolled || isOpen;

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Espacios', href: '#/espacios', page: 'espacios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Patrimonio', href: '#patrimonio' },
    { name: 'Cultura', href: '#cultura' },
    { name: 'Impacto Social', href: '#impacto' },
    { name: 'Librería', href: '#libreria' },
    { name: 'Colabora', href: '#colabora' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className={`navbar-wrapper ${solidHeader ? 'is-solid' : 'is-overlay'}`}>
      {solidHeader && <div className="inca-pattern-border"></div>}
      <div className="container nav-content">
        <a href="#inicio" className="brand-logo">
          <div className="brand-icon">
            <BookOpen size={24} color="#fff" />
          </div>
          <div className="brand-texts">
            <span className="brand-title font-display">BIBLIOTECA INCA</span>
            <span className="brand-sub">Instituto de Cultura Andina</span>
          </div>
        </a>

        {/* Menú Desktop */}
        <nav className="desktop-menu">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${link.page && link.page === currentPage ? 'is-current' : ''}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#colabora" className="btn btn-primary nav-cta">
            <HeartHandshake size={16} />
            <span>Apoyar Legado</span>
          </a>
        </nav>

        {/* Botón hamburguesa móvil */}
        <button
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menú"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Menú Móvil desplegable */}
      {isOpen && (
        <div className="mobile-menu">
          <div className="mobile-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="mobile-link"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#colabora"
              className="btn btn-primary"
              style={{ marginTop: '1rem', width: '100%' }}
              onClick={() => setIsOpen(false)}
            >
              <HeartHandshake size={18} />
              <span>Colaborar con la Biblioteca</span>
            </a>
          </div>
        </div>
      )}

      <style>{`
        .navbar-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .navbar-wrapper.is-overlay {
          background: linear-gradient(180deg, rgba(14, 11, 9, 0.62) 0%, rgba(14, 11, 9, 0) 100%);
          border-bottom: 1px solid transparent;
        }
        .navbar-wrapper.is-solid {
          background: rgba(252, 250, 247, 0.96);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--border-subtle);
          box-shadow: 0 4px 20px rgba(28, 25, 23, 0.06);
        }
        .nav-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 76px;
        }
        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }
        .brand-icon {
          width: 44px;
          height: 44px;
          background: linear-gradient(135deg, var(--primary-andina) 0%, #b45309 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(153, 59, 29, 0.25);
        }
        .brand-texts {
          display: flex;
          flex-direction: column;
        }
        .brand-title {
          font-weight: 800;
          font-size: 1.15rem;
          color: #1a1614;
          letter-spacing: 0.08em;
          line-height: 1.1;
          transition: color 0.3s ease;
        }
        .is-overlay .brand-title {
          color: #ffffff;
        }
        .brand-sub {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        .is-overlay .brand-sub {
          color: rgba(255, 255, 255, 0.78);
        }
        .desktop-menu {
          display: none;
          align-items: center;
          gap: 1.15rem;
        }
        @media (min-width: 1024px) {
          .desktop-menu {
            display: flex;
          }
          .mobile-toggle {
            display: none;
          }
        }
        .nav-link {
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-dark);
          transition: color 0.2s ease;
          position: relative;
          padding: 0.25rem 0;
        }
        .is-overlay .nav-link {
          color: rgba(255, 255, 255, 0.9);
        }
        .nav-link:hover,
        .nav-link.is-current {
          color: var(--primary-andina);
        }
        .is-overlay .nav-link:hover,
        .is-overlay .nav-link.is-current {
          color: #fbbf24;
        }
        .nav-cta {
          padding: 0.65rem 1.25rem;
          font-size: 0.88rem;
          margin-left: 0.5rem;
        }
        .is-overlay .nav-cta {
          background: rgba(245, 158, 11, 0.92);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
        }
        .is-overlay .nav-cta:hover {
          background: #d97706;
        }
        .mobile-toggle {
          color: var(--text-dark);
          padding: 0.5rem;
          transition: color 0.3s ease;
        }
        .is-overlay .mobile-toggle {
          color: #ffffff;
        }
        .mobile-menu {
          background: #ffffff;
          border-bottom: 1px solid var(--border-subtle);
          padding: 1.5rem;
          box-shadow: var(--shadow-md);
        }
        .mobile-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .mobile-link {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-dark);
          padding: 0.5rem 0;
          border-bottom: 1px solid #f3f0ea;
        }
      `}</style>
    </header>
  );
}
