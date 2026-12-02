import React, { useState, useEffect, useLayoutEffect, useMemo, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Bookmark, ArrowDown } from 'lucide-react';
import { heroSlides } from '../data/heroSlides';

const AUTOPLAY_DURATION = 6000;
const TRANSITION_DURATION = 780;

export default function HeroCover() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [expandingLayer, setExpandingLayer] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef(null);
  const expandingRef = useRef(null);
  const cardRefs = useRef(new Map());
  const prevRectsRef = useRef(new Map());
  const directionRef = useRef('next');
  const isAnimatingRef = useRef(false);
  const clearTimerRef = useRef(null);

  const totalSlides = heroSlides.length;
  const activeSlide = heroSlides[activeIndex];
  const bgSlide = heroSlides[bgIndex];

  // Cola de tarjetas visibles en orden circular después de la diapositiva activa
  const upcomingSlides = useMemo(() => {
    const list = [];
    for (let i = 1; i < totalSlides; i += 1) {
      list.push(heroSlides[(activeIndex + i) % totalSlides]);
    }
    return list;
  }, [activeIndex, totalSlides]);

  const goToSlide = useCallback(
    (targetIndex, direction = 'next') => {
      if (targetIndex === activeIndex || isAnimatingRef.current) return;

      directionRef.current = direction;

      const heroEl = heroRef.current;
      const targetSlide = heroSlides[targetIndex];
      const targetCardEl = cardRefs.current.get(targetSlide.id);

      // Guardamos posiciones actuales de todas las tarjetas para animación FLIP
      const snapshot = new Map();
      cardRefs.current.forEach((el, id) => {
        if (el) {
          snapshot.set(id, el.getBoundingClientRect());
        }
      });
      prevRectsRef.current = snapshot;

      let startRect = null;
      if (heroEl && targetCardEl) {
        const heroRect = heroEl.getBoundingClientRect();
        const cardRect = targetCardEl.getBoundingClientRect();
        if (cardRect.width > 0 && cardRect.height > 0) {
          startRect = {
            top: cardRect.top - heroRect.top,
            left: cardRect.left - heroRect.left,
            width: cardRect.width,
            height: cardRect.height,
            heroWidth: heroRect.width,
            heroHeight: heroRect.height,
          };
        }
      }

      isAnimatingRef.current = true;
      setExpandingLayer({
        id: targetSlide.id,
        targetIndex,
        image: targetSlide.image,
        title: targetSlide.titleLine1,
        startRect,
        key: `${targetSlide.id}-${Date.now()}`,
      });
      setActiveIndex(targetIndex);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    goToSlide((activeIndex + 1) % totalSlides, 'next');
  }, [activeIndex, totalSlides, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide((activeIndex - 1 + totalSlides) % totalSlides, 'prev');
  }, [activeIndex, totalSlides, goToSlide]);

  // Autoplay automático
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      handleNext();
    }, AUTOPLAY_DURATION);
    return () => clearInterval(timer);
  }, [handleNext, isPaused]);

  // Animación de expansión de tarjeta -> pantalla completa
  useLayoutEffect(() => {
    if (!expandingLayer || !expandingRef.current) return;

    const el = expandingRef.current;
    const { startRect, targetIndex } = expandingLayer;

    let anim;
    if (startRect) {
      anim = el.animate(
        [
          {
            top: `${startRect.top}px`,
            left: `${startRect.left}px`,
            width: `${startRect.width}px`,
            height: `${startRect.height}px`,
            borderRadius: '14px',
            boxShadow: '0 24px 45px rgba(0,0,0,0.55)',
          },
          {
            top: '0px',
            left: '0px',
            width: `${startRect.heroWidth}px`,
            height: `${startRect.heroHeight}px`,
            borderRadius: '0px',
            boxShadow: '0 0 0 rgba(0,0,0,0)',
          },
        ],
        {
          duration: TRANSITION_DURATION,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          fill: 'forwards',
        }
      );
    } else {
      // Respaldo suave si la tarjeta no estuviera visible en pantalla muy pequeña
      anim = el.animate(
        [
          { opacity: 0, transform: 'scale(1.06)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        {
          duration: 620,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );
    }

    const finalize = () => {
      setBgIndex(targetIndex);
      // Esperamos un frame para limpiar la capa expansiva sin parpadeos
      clearTimerRef.current = requestAnimationFrame(() => {
        setExpandingLayer(null);
        isAnimatingRef.current = false;
      });
    };

    anim.onfinish = finalize;

    return () => {
      if (clearTimerRef.current) cancelAnimationFrame(clearTimerRef.current);
      anim.cancel();
    };
  }, [expandingLayer]);

  // Animación FLIP para deslizar suavemente las tarjetas restantes hacia la izquierda
  useLayoutEffect(() => {
    const prevRects = prevRectsRef.current;
    if (!prevRects || prevRects.size === 0) return;

    upcomingSlides.forEach((slide, idx) => {
      const el = cardRefs.current.get(slide.id);
      if (!el) return;

      const prevRect = prevRects.get(slide.id);
      if (prevRect) {
        const newRect = el.getBoundingClientRect();
        const dx = prevRect.left - newRect.left;
        const dy = prevRect.top - newRect.top;

        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          el.animate(
            [
              { transform: `translate3d(${dx}px, ${dy}px, 0)` },
              { transform: 'translate3d(0, 0, 0)' },
            ],
            {
              duration: TRANSITION_DURATION - 40,
              easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
            }
          );
        }
      } else {
        // La diapositiva anterior entra suavemente en la cola
        const enterX = directionRef.current === 'prev' ? '-36px' : '56px';
        el.animate(
          [
            { opacity: 0, transform: `translate3d(${enterX}, 0, 0) scale(0.92)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          ],
          {
            duration: 650,
            delay: 140,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
          }
        );
      }
    });

    prevRectsRef.current = new Map();
  }, [upcomingSlides]);

  const formattedNumber = String(activeIndex + 1).padStart(2, '0');

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="cover-hero"
      aria-label="Portada Biblioteca Inca"
    >
      {/* Barra superior de progreso del slider */}
      <div className="cover-progress-track" aria-hidden="true">
        <div
          key={`progress-${activeSlide.id}`}
          className={`cover-progress-bar ${isPaused ? 'is-paused' : ''}`}
          style={{ animationDuration: `${AUTOPLAY_DURATION}ms` }}
        />
      </div>

      {/* Fondo actual a pantalla completa */}
      <div className="cover-bg-layer">
        <img
          src={bgSlide.image}
          alt={`${bgSlide.titleLine1} ${bgSlide.titleLine2}`}
          className="cover-bg-img"
          loading="eager"
          decoding="async"
        />
        <div className="cover-bg-scrim" />
      </div>

      {/* Capa de tarjeta que se expande a pantalla completa */}
      {expandingLayer && (
        <div
          ref={expandingRef}
          key={expandingLayer.key}
          className="cover-expanding-layer"
          aria-hidden="true"
        >
          <img
            src={expandingLayer.image}
            alt=""
            className="cover-bg-img"
            loading="eager"
          />
          <div className="cover-bg-scrim" />
        </div>
      )}

      {/* Contenido principal */}
      <div className="container cover-stage">
        {/* Columna izquierda: texto editorial animado */}
        <div key={`content-${activeSlide.id}`} className="cover-left">
          <div className="cover-eyebrow-wrap">
            <span className="cover-accent-line" />
            <p className="cover-location">{activeSlide.location}</p>
          </div>

          <h1 className="cover-title">
            <span className="cover-title-line">{activeSlide.titleLine1}</span>
            <span className="cover-title-line">{activeSlide.titleLine2}</span>
          </h1>

          <p className="cover-desc">{activeSlide.description}</p>

          <div className="cover-cta-row">
            <a
              href={activeSlide.ctaHref}
              className="cover-icon-btn"
              aria-label="Guardar o explorar"
            >
              <Bookmark size={16} fill="currentColor" />
            </a>
            <a href={activeSlide.ctaHref} className="cover-pill-btn">
              {activeSlide.ctaText}
            </a>
          </div>
        </div>

        {/* Columna derecha: tarjetas deslizantes + controles + numeración */}
        <div
          className="cover-right"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="cover-cards-track">
            {upcomingSlides.map((slide) => (
              <button
                key={slide.id}
                type="button"
                ref={(el) => {
                  if (el) cardRefs.current.set(slide.id, el);
                  else cardRefs.current.delete(slide.id);
                }}
                className="cover-card"
                onClick={() =>
                  goToSlide(
                    heroSlides.findIndex((s) => s.id === slide.id),
                    'next'
                  )
                }
                aria-label={`Ver ${slide.titleLine1} ${slide.titleLine2}`}
              >
                <img
                  src={slide.image}
                  alt={`${slide.titleLine1} ${slide.titleLine2}`}
                  className="cover-card-img"
                  loading="eager"
                  decoding="async"
                />
                <div className="cover-card-scrim" />
                <div className="cover-card-content">
                  <span className="cover-card-bar" />
                  <span className="cover-card-loc">{slide.location}</span>
                  <span className="cover-card-title">
                    {slide.cardTitle.split('\n').map((part, idx) => (
                      <React.Fragment key={idx}>
                        {part}
                        {idx === 0 && <br />}
                      </React.Fragment>
                    ))}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Controles inferiores: flechas, línea divisoria y número 01 */}
          <div className="cover-controls-row">
            <div className="cover-arrows">
              <button
                type="button"
                className="cover-arrow-btn"
                onClick={handlePrev}
                aria-label="Diapositiva anterior"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="cover-arrow-btn"
                onClick={handleNext}
                aria-label="Siguiente diapositiva"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="cover-divider-line" />

            <div className="cover-counter" aria-live="polite">
              <span key={formattedNumber} className="cover-counter-num">
                {formattedNumber}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador sutil para bajar al contenido */}
      <a
        href="#presentacion"
        className="cover-scroll-cue"
        aria-label="Desplazar hacia abajo para explorar la biblioteca"
      >
        <ArrowDown size={15} />
        <span>Explorar sitio</span>
      </a>

      <style>{`
        .cover-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 640px;
          max-height: 1080px;
          overflow: hidden;
          background: #1a1512;
          color: #ffffff;
          display: flex;
          align-items: flex-end;
        }

        /* Barra de progreso superior */
        .cover-progress-track {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3.5px;
          background: rgba(255, 255, 255, 0.14);
          z-index: 120;
        }
        .cover-progress-bar {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #eab308 0%, #f59e0b 100%);
          animation-name: coverProgressFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        .cover-progress-bar.is-paused {
          animation-play-state: paused;
        }
        @keyframes coverProgressFill {
          from { width: 0%; }
          to { width: 100%; }
        }

        /* Fondo estático y capa expansiva */
        .cover-bg-layer,
        .cover-expanding-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .cover-bg-layer {
          z-index: 1;
        }
        .cover-expanding-layer {
          z-index: 2;
          inset: auto;
          will-change: top, left, width, height, border-radius;
        }
        .cover-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          user-select: none;
        }
        .cover-bg-scrim {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(14, 11, 9, 0.58) 0%, rgba(14, 11, 9, 0.12) 28%, rgba(14, 11, 9, 0.45) 100%),
            linear-gradient(95deg, rgba(14, 11, 9, 0.78) 0%, rgba(14, 11, 9, 0.42) 48%, rgba(14, 11, 9, 0.16) 100%);
        }

        /* Escenario principal */
        .cover-stage {
          position: relative;
          z-index: 10;
          width: 100%;
          padding-top: 6.5rem;
          padding-bottom: 3.75rem;
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: end;
        }
        @media (min-width: 1024px) {
          .cover-stage {
            grid-template-columns: 1fr 1.18fr;
            gap: 3rem;
            padding-bottom: 4.5rem;
          }
        }

        /* Columna izquierda (texto activo) */
        .cover-left {
          padding-bottom: 0.5rem;
        }
        .cover-eyebrow-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin-bottom: 0.85rem;
          animation: coverFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-accent-line {
          width: 24px;
          height: 2.5px;
          background: #f59e0b;
          border-radius: 2px;
        }
        .cover-location {
          font-size: 0.95rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.92);
          letter-spacing: 0.02em;
        }
        .cover-title {
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-weight: 700;
          font-size: clamp(2.85rem, 6vw, 5.1rem);
          line-height: 0.95;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          color: #ffffff;
          margin-bottom: 1.25rem;
          display: flex;
          flex-direction: column;
          text-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
          animation: coverFadeUp 0.72s 0.08s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-title-line {
          display: block;
        }
        .cover-desc {
          font-size: 0.95rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.84);
          max-width: 430px;
          margin-bottom: 1.75rem;
          animation: coverFadeUp 0.72s 0.16s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-cta-row {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          animation: coverFadeUp 0.72s 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-icon-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #f59e0b;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(245, 158, 11, 0.38);
          transition: transform 0.25s ease, background 0.25s ease;
        }
        .cover-icon-btn:hover {
          background: #d97706;
          transform: translateY(-2px) scale(1.04);
        }
        .cover-pill-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.72rem 1.55rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.45);
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(6px);
          color: #ffffff;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition: all 0.25s ease;
        }
        .cover-pill-btn:hover {
          background: #ffffff;
          color: #1c1917;
          border-color: #ffffff;
          transform: translateY(-2px);
        }

        @keyframes coverFadeUp {
          from {
            opacity: 0;
            transform: translate3d(0, 22px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* Columna derecha (tarjetas + controles) */
        .cover-right {
          position: relative;
          z-index: 12;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          min-width: 0;
        }
        .cover-cards-track {
          display: flex;
          gap: 1rem;
          align-items: stretch;
          overflow: visible;
        }
        .cover-card {
          position: relative;
          flex: 0 0 140px;
          height: 205px;
          border-radius: 14px;
          overflow: hidden;
          text-align: left;
          padding: 0;
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.48);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
          background: #29221e;
        }
        @media (min-width: 640px) {
          .cover-card {
            flex: 0 0 164px;
            height: 245px;
          }
        }
        @media (min-width: 1200px) {
          .cover-card {
            flex: 0 0 176px;
            height: 268px;
          }
        }
        .cover-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 44px rgba(0, 0, 0, 0.62);
        }
        /* En pantallas medianas/chicas limitamos tarjetas visibles para no desbordar */
        @media (max-width: 639px) {
          .cover-card:nth-child(n+3) {
            display: none;
          }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .cover-card:nth-child(n+4) {
            display: none;
          }
        }

        .cover-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .cover-card:hover .cover-card-img {
          transform: scale(1.07);
        }
        .cover-card-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0) 38%,
            rgba(12, 10, 8, 0.88) 100%
          );
        }
        .cover-card-content {
          position: absolute;
          inset: auto 0 0 0;
          padding: 1rem 0.95rem;
          display: flex;
          flex-direction: column;
          gap: 0.28rem;
          z-index: 2;
        }
        .cover-card-bar {
          width: 14px;
          height: 2px;
          background: #f59e0b;
          margin-bottom: 0.15rem;
        }
        .cover-card-loc {
          font-size: 0.66rem;
          color: rgba(255, 255, 255, 0.78);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cover-card-title {
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-size: 1.08rem;
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: #ffffff;
        }

        /* Fila inferior: botones, línea divisoria y contador */
        .cover-controls-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }
        .cover-arrows {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .cover-arrow-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.36);
          background: rgba(20, 16, 13, 0.25);
          backdrop-filter: blur(6px);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
        }
        .cover-arrow-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          border-color: #ffffff;
          transform: scale(1.06);
        }
        .cover-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.28);
        }
        .cover-counter {
          overflow: hidden;
          min-width: 44px;
          text-align: right;
        }
        .cover-counter-num {
          display: inline-block;
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-size: 2.35rem;
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0.04em;
          color: #ffffff;
          animation: counterSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes counterSlideIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Botón sutil para bajar al resto del sitio */
        .cover-scroll-cue {
          position: absolute;
          bottom: 1.15rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 15;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .cover-scroll-cue:hover {
          color: #ffffff;
          transform: translateX(-50%) translateY(2px);
        }
        @media (max-width: 767px) {
          .cover-hero {
            min-height: 100svh;
            height: auto;
          }
          .cover-stage {
            padding-top: 6rem;
            padding-bottom: 3.5rem;
          }
          .cover-scroll-cue {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
