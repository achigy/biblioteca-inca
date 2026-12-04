import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle2,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Compass,
  CalendarHeart,
} from 'lucide-react';
import { spacesData } from '../data/spacesData';
import { imagenes } from '../assets/imagenes';

function SpaceCard({ space, reversed, onOpenLightbox }) {
  const images = space.gallery && space.gallery.length > 0 ? space.gallery : [space.coverImage];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentImage = images[selectedIdx] || space.coverImage;

  return (
    <article id={space.id} className={`space-showcase ${reversed ? 'is-reversed' : ''}`}>
      {/* Columna visual: foto principal + miniaturas */}
      <div className="space-media">
        <div className="space-main-frame">
          <img
            src={currentImage}
            alt={`${space.name} - Biblioteca Inca`}
            className="space-main-img"
            onClick={() => onOpenLightbox(space, selectedIdx)}
          />
          <div className="space-frame-overlay">
            <span className="space-num-pill font-display">{space.number}</span>
            <button
              type="button"
              className="space-zoom-btn"
              onClick={() => onOpenLightbox(space, selectedIdx)}
              aria-label={`Ampliar fotografía de ${space.name}`}
            >
              <Maximize2 size={16} />
              <span>Ampliar</span>
            </button>
          </div>
        </div>

        {images.length > 1 && (
          <div className="space-thumbs" aria-label={`Galería de ${space.name}`}>
            {images.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                className={`space-thumb-btn ${idx === selectedIdx ? 'is-active' : ''}`}
                onClick={() => setSelectedIdx(idx)}
                aria-label={`Ver imagen ${idx + 1} de ${space.name}`}
              >
                <img src={imgUrl} alt={`${space.name} vista ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Columna editorial */}
      <div className="space-info">
        <div className="space-meta-row">
          <span className="space-tag">{space.tag}</span>
        </div>

        <h2 className="space-title">{space.name}</h2>
        <p className="space-subtitle">{space.subtitle}</p>
        <p className="space-desc">{space.description}</p>

        <ul className="space-highlights">
          {space.highlights.map((item, i) => (
            <li key={i} className="space-highlight-item">
              <CheckCircle2 size={17} className="highlight-icon" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="space-footer-row">
          <div className="space-schedule">
            <Clock size={15} />
            <span>{space.schedule}</span>
          </div>
          <a href="#contacto" className="btn btn-outline space-action-btn">
            <CalendarHeart size={16} />
            <span>Coordinar visita</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function SpacesPage() {
  const [activeFilter, setActiveFilter] = useState('todos');
  const [lightbox, setLightbox] = useState(null); // { space, index }

  const filteredSpaces =
    activeFilter === 'todos'
      ? spacesData
      : spacesData.filter((s) => s.id === activeFilter);

  useEffect(() => {
    if (!lightbox) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) => {
          if (!prev) return null;
          const total = prev.space.gallery.length;
          return { ...prev, index: (prev.index + 1) % total };
        });
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) => {
          if (!prev) return null;
          const total = prev.space.gallery.length;
          return { ...prev, index: (prev.index - 1 + total) % total };
        });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox]);

  return (
    <div className="spaces-page">
      {/* Cabecera inmersiva de la página de Espacios */}
      <section className="spaces-hero">
        <div className="spaces-hero-bg">
          <img
            src={imagenes.portadaAmbientes || spacesData[0].coverImage}
            alt="Espacios de la Biblioteca Inca en Cochabamba"
          />
          <div className="spaces-hero-scrim" />
        </div>

        <div className="container spaces-hero-content">
          <a href="#inicio" className="spaces-back-link">
            <ArrowLeft size={16} />
            <span>Volver a la portada</span>
          </a>

          <div className="spaces-eyebrow">
            <Compass size={14} />
            <span>Recorrido por la Casona · Zona El Frutillar, Cochabamba</span>
          </div>

          <h1 className="spaces-hero-title">
            Nuestros Espacios Culturales
          </h1>

          <p className="spaces-hero-desc">
            Descubre los cinco ambientes que dan vida a la Biblioteca Inca: salones para el diálogo,
            arquitectura tradicional, jardines serenos, archivo patrimonial y librería abierta al público.
          </p>
        </div>
      </section>

      {/* Barra de filtros por espacio */}
      <section className="spaces-filter-bar">
        <div className="container spaces-filter-inner">
          <button
            type="button"
            className={`filter-pill ${activeFilter === 'todos' ? 'is-active' : ''}`}
            onClick={() => setActiveFilter('todos')}
          >
            Todos los espacios ({spacesData.length})
          </button>
          {spacesData.map((space) => (
            <button
              key={space.id}
              type="button"
              className={`filter-pill ${activeFilter === space.id ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(space.id)}
            >
              <span className="pill-num">{space.number}</span>
              <span>{space.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Listado / detalle de los espacios */}
      <section className="spaces-list-section">
        <div className="container spaces-list-container">
          {filteredSpaces.map((space, idx) => (
            <SpaceCard
              key={space.id}
              space={space}
              reversed={idx % 2 === 1}
              onOpenLightbox={(sp, imageIdx) => setLightbox({ space: sp, index: imageIdx })}
            />
          ))}
        </div>
      </section>

      {/* Invitación final a visitar el predio */}
      <section className="spaces-cta-section">
        <div className="container">
          <div className="spaces-cta-box">
            <div className="spaces-cta-text">
              <div className="spaces-location-tag">
                <MapPin size={15} />
                <span>Av. Segunda Circunvalación, casi calle Roma · El Frutillar</span>
              </div>
              <h2>¿Deseas visitar nuestros espacios o coordinar un evento cultural?</h2>
              <p>
                Recibimos a estudiantes, investigadores, colegios, colectivos culturales y lectores
                interesados en recorrer la biblioteca y su patrimonio.
              </p>
            </div>
            <div className="spaces-cta-actions">
              <a href="#contacto" className="btn btn-primary">
                <span>Contacto y Ubicación</span>
              </a>
              <a href="#inicio" className="btn btn-outline">
                <ArrowLeft size={16} />
                <span>Volver al inicio</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Lightbox para ampliar fotografías */}
      {lightbox && (
        <div
          className="spaces-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${lightbox.space.name}`}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar vista ampliada"
            >
              <X size={22} />
            </button>

            <img
              src={lightbox.space.gallery[lightbox.index]}
              alt={`${lightbox.space.name} foto ${lightbox.index + 1}`}
              className="lightbox-img"
            />

            <div className="lightbox-caption">
              <div>
                <strong>{lightbox.space.name}</strong>
                <span> · {lightbox.space.tag}</span>
              </div>
              <span className="lightbox-count">
                {lightbox.index + 1} / {lightbox.space.gallery.length}
              </span>
            </div>

            {lightbox.space.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav is-prev"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index: (prev.index - 1 + prev.space.gallery.length) % prev.space.gallery.length,
                    }))
                  }
                  aria-label="Foto anterior"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav is-next"
                  onClick={() =>
                    setLightbox((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.space.gallery.length,
                    }))
                  }
                  aria-label="Foto siguiente"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        .spaces-page {
          background: var(--bg-sand);
          min-height: 100vh;
        }

        /* Hero Banner */
        .spaces-hero {
          position: relative;
          min-height: 58vh;
          display: flex;
          align-items: flex-end;
          padding: 8.5rem 0 4rem 0;
          overflow: hidden;
          color: #ffffff;
          background: #1a1512;
        }
        .spaces-hero-bg {
          position: absolute;
          inset: 0;
          z-index: 1;
        }
        .spaces-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .spaces-hero-scrim {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(16, 13, 10, 0.72) 0%, rgba(16, 13, 10, 0.45) 45%, rgba(16, 13, 10, 0.88) 100%);
        }
        .spaces-hero-content {
          position: relative;
          z-index: 5;
          max-width: 820px;
        }
        .spaces-back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255, 255, 255, 0.86);
          font-size: 0.88rem;
          font-weight: 600;
          padding: 0.45rem 1rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(6px);
          margin-bottom: 1.5rem;
          transition: all 0.25s ease;
        }
        .spaces-back-link:hover {
          background: #ffffff;
          color: #1c1917;
          border-color: #ffffff;
        }
        .spaces-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #fbbf24;
          margin-bottom: 0.85rem;
        }
        .spaces-hero-title {
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-size: clamp(2.4rem, 5vw, 4.1rem);
          font-weight: 700;
          text-transform: uppercase;
          line-height: 1.02;
          color: #ffffff;
          margin-bottom: 1rem;
        }
        .spaces-hero-desc {
          font-size: 1.08rem;
          line-height: 1.68;
          color: rgba(255, 255, 255, 0.86);
          max-width: 660px;
        }

        /* Barra de filtros */
        .spaces-filter-bar {
          position: sticky;
          top: 76px;
          z-index: 40;
          background: rgba(252, 250, 247, 0.94);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--border-subtle);
          padding: 1rem 0;
        }
        .spaces-filter-inner {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
          align-items: center;
        }
        .filter-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.52rem 1.05rem;
          border-radius: 9999px;
          font-size: 0.86rem;
          font-weight: 600;
          color: var(--text-muted);
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          transition: all 0.22s ease;
        }
        .filter-pill:hover {
          border-color: var(--primary-andina);
          color: var(--primary-andina);
        }
        .filter-pill.is-active {
          background: var(--primary-andina);
          border-color: var(--primary-andina);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(153, 59, 29, 0.22);
        }
        .pill-num {
          font-size: 0.72rem;
          opacity: 0.75;
          font-weight: 700;
        }

        /* Listado de espacios */
        .spaces-list-section {
          padding: 4.5rem 0;
        }
        .spaces-list-container {
          display: flex;
          flex-direction: column;
          gap: 5rem;
        }
        .space-showcase {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          box-shadow: var(--shadow-md);
        }
        @media (min-width: 1024px) {
          .space-showcase {
            grid-template-columns: 1.08fr 0.92fr;
            gap: 3.25rem;
            padding: 2.25rem;
          }
          .space-showcase.is-reversed .space-media {
            order: 2;
          }
          .space-showcase.is-reversed .space-info {
            order: 1;
          }
        }

        .space-media {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .space-main-frame {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          aspect-ratio: 16 / 10;
          background: #1c1917;
        }
        .space-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          cursor: zoom-in;
          transition: transform 0.55s ease;
        }
        .space-main-frame:hover .space-main-img {
          transform: scale(1.03);
        }
        .space-frame-overlay {
          position: absolute;
          inset: 1rem 1rem auto 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          pointer-events: none;
        }
        .space-num-pill {
          background: rgba(24, 20, 17, 0.82);
          backdrop-filter: blur(6px);
          color: #fbbf24;
          padding: 0.35rem 0.8rem;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.16);
        }
        .space-zoom-btn {
          pointer-events: auto;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(24, 20, 17, 0.82);
          backdrop-filter: blur(6px);
          color: #ffffff;
          padding: 0.42rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.78rem;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.22);
          transition: background 0.2s ease;
        }
        .space-zoom-btn:hover {
          background: var(--primary-andina);
        }

        .space-thumbs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        .space-thumb-btn {
          border-radius: var(--radius-sm);
          overflow: hidden;
          aspect-ratio: 16 / 10;
          border: 2px solid transparent;
          opacity: 0.68;
          transition: all 0.22s ease;
          padding: 0;
        }
        .space-thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .space-thumb-btn:hover,
        .space-thumb-btn.is-active {
          opacity: 1;
          border-color: var(--primary-andina);
          transform: translateY(-2px);
        }

        /* Info del espacio */
        .space-meta-row {
          margin-bottom: 0.75rem;
        }
        .space-tag {
          display: inline-block;
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--primary-andina);
          background: rgba(153, 59, 29, 0.08);
          padding: 0.32rem 0.85rem;
          border-radius: 9999px;
        }
        .space-title {
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          color: #1c1917;
          margin-bottom: 0.5rem;
        }
        .space-subtitle {
          font-family: var(--font-serif);
          font-size: 1.08rem;
          font-weight: 600;
          color: var(--gold-inca);
          margin-bottom: 1rem;
        }
        .space-desc {
          font-size: 0.98rem;
          line-height: 1.72;
          color: var(--text-muted);
          margin-bottom: 1.4rem;
        }
        .space-highlights {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin-bottom: 1.75rem;
          padding-top: 1.1rem;
          border-top: 1px solid #f0ebe3;
        }
        .space-highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.92rem;
          color: var(--text-dark);
        }
        .highlight-icon {
          color: var(--primary-andina);
          flex-shrink: 0;
          margin-top: 0.2rem;
        }
        .space-footer-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.15rem;
          border-top: 1px solid #f0ebe3;
        }
        .space-schedule {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.84rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .space-action-btn {
          padding: 0.65rem 1.25rem;
          font-size: 0.86rem;
        }

        /* CTA Inferior */
        .spaces-cta-section {
          padding: 0 0 5.5rem 0;
        }
        .spaces-cta-box {
          background: linear-gradient(135deg, #271b16 0%, #3d2317 100%);
          color: #ffffff;
          border-radius: var(--radius-lg);
          padding: 2.75rem 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          justify-content: space-between;
          box-shadow: var(--shadow-lg);
        }
        @media (min-width: 1024px) {
          .spaces-cta-box {
            flex-direction: row;
            align-items: center;
            padding: 3.25rem 3.5rem;
          }
        }
        .spaces-location-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: #fbbf24;
          margin-bottom: 0.65rem;
        }
        .spaces-cta-text h2 {
          color: #ffffff;
          font-size: clamp(1.5rem, 2.6vw, 2.05rem);
          margin-bottom: 0.65rem;
        }
        .spaces-cta-text p {
          color: rgba(255, 255, 255, 0.82);
          max-width: 600px;
        }
        .spaces-cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          flex-shrink: 0;
        }

        /* Lightbox */
        .spaces-lightbox {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(12, 10, 8, 0.92);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .lightbox-inner {
          position: relative;
          max-width: 1040px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .lightbox-img {
          max-height: 78vh;
          width: auto;
          max-width: 100%;
          border-radius: var(--radius-md);
          object-fit: contain;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        }
        .lightbox-caption {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.95rem;
        }
        .lightbox-count {
          color: #fbbf24;
          font-weight: 700;
        }
        .lightbox-close {
          position: absolute;
          top: -2.8rem;
          right: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lightbox-close:hover {
          background: var(--primary-andina);
        }
        .lightbox-nav {
          position: absolute;
          top: 46%;
          transform: translateY(-50%);
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lightbox-nav:hover {
          background: var(--primary-andina);
        }
        .lightbox-nav.is-prev { left: 0.75rem; }
        .lightbox-nav.is-next { right: 0.75rem; }
      `}</style>
    </div>
  );
}
