import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  BookOpen,
  Search,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ExternalLink,
  ShoppingBag,
  Sparkles,
  Bookmark,
  Star,
  LayoutGrid,
  Layers,
} from 'lucide-react';
import { bookstoreBooks } from '../data/bookstoreBooks';
import { libraryData } from '../data/libraryData';

const AUTO_ROTATE_MS = 5500;

function BookCoverVisual({ book, size = 'md' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [c1, c2] = book.palette || ['#993b1d', '#c9822b'];
  const hasRealCover = Boolean(book.cover) && !imgFailed;

  useEffect(() => {
    setImgFailed(false);
  }, [book.id, book.cover]);

  return (
    <div className={`book-cover-3d is-${size}`}>
      {hasRealCover ? (
        <img
          src={book.cover}
          alt={`Portada de ${book.title}`}
          className="book-cover-photo"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div
          className="book-cover-editorial"
          style={{
            background: `linear-gradient(145deg, ${c1} 0%, #1c1613 100%)`,
          }}
        >
          <div className="editorial-spine-line" />
          <div className="editorial-top-tag" style={{ color: c2 }}>
            {book.country}
          </div>
          <div className="editorial-center-box">
            <span className="editorial-rule" style={{ background: c2 }} />
            <h4 className="editorial-title font-serif">{book.title}</h4>
            <span className="editorial-rule" style={{ background: c2 }} />
          </div>
          <div className="editorial-bottom">
            <span className="editorial-author">{book.author}</span>
            <span className="editorial-imprint">BIBLIOTECA INCA</span>
          </div>
        </div>
      )}
      <div className="book-spine-sheen" aria-hidden="true" />
    </div>
  );
}

export default function Bookstore() {
  const [viewMode, setViewMode] = useState('vitrina'); // 'vitrina' | 'catalogo'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeBookId, setActiveBookId] = useState(bookstoreBooks[0].id);
  const [shelfPage, setShelfPage] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [savedIds, setSavedIds] = useState([]);

  const categories = useMemo(() => {
    const set = new Set(bookstoreBooks.map((b) => b.category));
    return ['Todos', ...Array.from(set)];
  }, []);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookstoreBooks.filter((book) => {
      const matchesCat =
        selectedCategory === 'Todos' || book.category === selectedCategory;
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.country.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  // Libro activo mostrado en el estante principal
  const activeBook = useMemo(() => {
    return (
      filteredBooks.find((b) => b.id === activeBookId) ||
      filteredBooks[0] ||
      bookstoreBooks[0]
    );
  }, [filteredBooks, activeBookId]);

  const activeFilteredIndex = useMemo(() => {
    return Math.max(
      0,
      filteredBooks.findIndex((b) => b.id === activeBook.id)
    );
  }, [filteredBooks, activeBook]);

  // Paginación del estante inferior (4 libros por vista en modo Vitrina)
  const booksPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / booksPerPage));

  useEffect(() => {
    setShelfPage(0);
  }, [searchQuery, selectedCategory]);

  const visibleShelfBooks = useMemo(() => {
    if (viewMode === 'catalogo') return filteredBooks;
    const start = shelfPage * booksPerPage;
    return filteredBooks.slice(start, start + booksPerPage);
  }, [filteredBooks, shelfPage, viewMode]);

  const handleNextFeatured = useCallback(() => {
    if (filteredBooks.length === 0) return;
    const nextIdx = (activeFilteredIndex + 1) % filteredBooks.length;
    setActiveBookId(filteredBooks[nextIdx].id);
    if (viewMode === 'vitrina') {
      setShelfPage(Math.floor(nextIdx / booksPerPage));
    }
  }, [filteredBooks, activeFilteredIndex, viewMode]);

  const handlePrevFeatured = useCallback(() => {
    if (filteredBooks.length === 0) return;
    const prevIdx =
      (activeFilteredIndex - 1 + filteredBooks.length) % filteredBooks.length;
    setActiveBookId(filteredBooks[prevIdx].id);
    if (viewMode === 'vitrina') {
      setShelfPage(Math.floor(prevIdx / booksPerPage));
    }
  }, [filteredBooks, activeFilteredIndex, viewMode]);

  // Auto-rotación de portadas en el estante principal
  useEffect(() => {
    if (!isAutoPlaying || isHovered || filteredBooks.length <= 1) {
      return undefined;
    }
    const timer = setInterval(() => {
      handleNextFeatured();
    }, AUTO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, filteredBooks.length, handleNextFeatured]);

  const toggleSaveBook = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isSaved = savedIds.includes(activeBook.id);

  return (
    <section id="libreria" className="section bookstore-section">
      <div className="container">
        {/* Encabezado editorial de la sección */}
        <div className="bookstore-intro">
          <div>
            <div className="section-tag">
              <ShoppingBag size={14} />
              <span>Espacio de Circulación · Librería</span>
            </div>
            <h2 className="section-title">
              Descubre, encuentra y conserva conocimiento
            </h2>
          </div>
          <p className="bookstore-intro-desc">
            Además de ser un repositorio patrimonial, la Biblioteca Inca cuenta
            con una librería especializada donde lectores y coleccionistas pueden
            adquirir catálogos de arte, historia y joyas editoriales andinas.
          </p>
        </div>

        {/* Vitrina estilo estantería */}
        <div
          className="shelf-board"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Barra superior dentro de la vitrina */}
          <div className="shelf-topbar">
            <div className="shelf-brand">
              <BookOpen size={20} className="shelf-brand-icon" />
              <span className="shelf-brand-text">LIBROS</span>
            </div>

            <div className="shelf-mode-tabs" role="tablist" aria-label="Modo de catálogo">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'vitrina'}
                className={`shelf-mode-btn ${viewMode === 'vitrina' ? 'is-active' : ''}`}
                onClick={() => setViewMode('vitrina')}
              >
                <Layers size={15} />
                <span>Vitrina</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'catalogo'}
                className={`shelf-mode-btn ${viewMode === 'catalogo' ? 'is-active' : ''}`}
                onClick={() => setViewMode('catalogo')}
              >
                <LayoutGrid size={15} />
                <span>Catálogo ({filteredBooks.length})</span>
              </button>
            </div>

            <div className="shelf-top-actions">
              <button
                type="button"
                className={`shelf-bookmark-pill ${savedIds.length > 0 ? 'has-items' : ''}`}
                onClick={() => toggleSaveBook(activeBook.id)}
                title="Guardar obra actual en favoritos"
              >
                <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
                <span>{savedIds.length}</span>
              </button>
              <a
                href={libraryData.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="shelf-external-pill"
              >
                <span>Consultar obras</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Estante superior: Buscador + Portada protagonista + Tarjetas informativas */}
          <div className="shelf-upper">
            {/* Columna izquierda */}
            <div className="shelf-upper-left">
              <h3 className="shelf-heading font-serif">
                Joyas &amp;
                <br />
                Destacados
              </h3>
              <p className="shelf-sub">
                Explora {bookstoreBooks.length} títulos selectos de arte,
                arquitectura y memoria andina.
              </p>

              <div className="shelf-search-box">
                <Search size={15} className="shelf-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Título, autor o país..."
                  aria-label="Buscar libros en la librería"
                />
              </div>

              <div className="shelf-category-chips">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-chip ${selectedCategory === cat ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Centro: Portada principal apoyada sobre la repisa */}
            <div className="shelf-featured-stage">
              <div key={activeBook.id} className="shelf-featured-book">
                <BookCoverVisual book={activeBook} size="lg" />
              </div>
            </div>

            {/* Derecha: Dos tarjetas verticales con etiqueta lateral rotada */}
            <div className="shelf-right-cards">
              {/* Tarjeta dorada: Colección / Autor */}
              <div className="shelf-side-card-wrap">
                <span className="side-vertical-label">Colección &amp; País</span>
                <div className="shelf-gold-card">
                  <span className="gold-card-kicker">{activeBook.category}</span>
                  <strong className="gold-card-author font-serif">
                    {activeBook.author}
                  </strong>
                  <span className="gold-card-country">{activeBook.country}</span>
                  <div className="gold-card-emblem">
                    <Sparkles size={22} />
                    <span>Edición de Acervo</span>
                  </div>
                </div>
              </div>

              {/* Tarjeta blanca: Controlador de exhibición */}
              <div className="shelf-side-card-wrap">
                <span className="side-vertical-label">En Exhibición</span>
                <div className="shelf-player-card">
                  <div className="player-book-title">{activeBook.title}</div>
                  <div className="player-book-author">{activeBook.author}</div>

                  <div
                    className={`player-disc ${isAutoPlaying && !isHovered ? 'is-spinning' : ''}`}
                  >
                    {activeBook.cover ? (
                      <img src={activeBook.cover} alt="" />
                    ) : (
                      <BookOpen size={20} color="#993b1d" />
                    )}
                  </div>

                  <div className="player-progress-track">
                    <div
                      key={`bar-${activeBook.id}-${isAutoPlaying}`}
                      className={`player-progress-fill ${
                        !isAutoPlaying || isHovered ? 'is-paused' : ''
                      }`}
                      style={{ animationDuration: `${AUTO_ROTATE_MS}ms` }}
                    />
                  </div>

                  <div className="player-controls">
                    <button
                      type="button"
                      className="player-ctrl-btn"
                      onClick={handlePrevFeatured}
                      aria-label="Libro anterior"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="player-play-btn"
                      onClick={() => setIsAutoPlaying((prev) => !prev)}
                      aria-label={
                        isAutoPlaying
                          ? 'Pausar rotación automática'
                          : 'Reanudar rotación automática'
                      }
                    >
                      {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
                    </button>
                    <button
                      type="button"
                      className="player-ctrl-btn"
                      onClick={handleNextFeatured}
                      aria-label="Siguiente libro"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Repisa física 3D */}
          <div className="shelf-ledge" aria-hidden="true" />

          {/* Estante inferior: Fila / Grilla de libros */}
          <div className="shelf-lower">
            <div className="shelf-lower-header">
              <div className="shelf-lower-title-wrap">
                <span className="lower-vertical-label">Obras en Librería</span>
                <span className="lower-count-note">
                  Haz clic en cualquier portada para verla en grande ·{' '}
                  <strong>
                    {activeFilteredIndex + 1} de {filteredBooks.length}
                  </strong>
                </span>
              </div>

              {viewMode === 'vitrina' && totalPages > 1 && (
                <div className="shelf-pagination">
                  <button
                    type="button"
                    className="page-arrow-btn"
                    onClick={() =>
                      setShelfPage((p) => (p - 1 + totalPages) % totalPages)
                    }
                    aria-label="Página anterior de libros"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="page-indicator">
                    {shelfPage + 1} / {totalPages}
                  </span>
                  <button
                    type="button"
                    className="page-arrow-btn"
                    onClick={() => setShelfPage((p) => (p + 1) % totalPages)}
                    aria-label="Siguiente página de libros"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>

            {filteredBooks.length === 0 ? (
              <div className="shelf-empty">
                No se encontraron títulos que coincidan con &ldquo;{searchQuery}
                &rdquo;.
              </div>
            ) : (
              <div
                className={`shelf-books-grid ${
                  viewMode === 'catalogo' ? 'is-expanded' : ''
                }`}
              >
                {visibleShelfBooks.map((book) => {
                  const isCurrent = book.id === activeBook.id;
                  return (
                    <div
                      key={book.id}
                      className={`shelf-book-item ${isCurrent ? 'is-selected' : ''}`}
                    >
                      <button
                        type="button"
                        className="shelf-book-thumb-btn"
                        onClick={() => setActiveBookId(book.id)}
                        aria-label={`Destacar ${book.title}`}
                      >
                        <BookCoverVisual book={book} size="sm" />
                      </button>

                      <div className="shelf-book-meta">
                        <div className="book-stars" aria-hidden="true">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              size={11}
                              fill={n <= 4 || book.cover ? '#d49a4c' : 'none'}
                              color="#d49a4c"
                            />
                          ))}
                        </div>
                        <h4
                          className="shelf-book-title"
                          onClick={() => setActiveBookId(book.id)}
                        >
                          {book.title}
                        </h4>
                        <p className="shelf-book-author">{book.author}</p>
                        <a
                          href="#contacto"
                          className="shelf-buy-pill"
                        >
                          Consultar
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .bookstore-section {
          background: linear-gradient(180deg, #faf6f0 0%, #f3eadc 100%);
        }
        .bookstore-intro {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          justify-content: space-between;
          margin-bottom: 2.5rem;
        }
        @media (min-width: 1024px) {
          .bookstore-intro {
            flex-direction: row;
            align-items: flex-end;
            gap: 3rem;
          }
        }
        .bookstore-intro-desc {
          max-width: 520px;
          color: var(--text-muted);
          font-size: 1.02rem;
          line-height: 1.65;
        }

        /* Tablero principal estilo vitrina de librería */
        .shelf-board {
          background: #fcfaf7;
          border-radius: 28px;
          border: 1px solid rgba(215, 200, 180, 0.55);
          box-shadow: 0 28px 65px -20px rgba(45, 28, 12, 0.16);
          overflow: hidden;
        }

        /* Topbar */
        .shelf-topbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.5rem 2rem 1rem 2rem;
        }
        .shelf-brand {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }
        .shelf-brand-icon {
          color: var(--primary-andina);
        }
        .shelf-brand-text {
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-weight: 700;
          font-size: 1.25rem;
          letter-spacing: 0.14em;
          color: #1c1917;
        }
        .shelf-mode-tabs {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: #f3ede3;
          padding: 0.3rem;
          border-radius: 9999px;
        }
        .shelf-mode-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.48rem 1.1rem;
          border-radius: 9999px;
          font-size: 0.84rem;
          font-weight: 600;
          color: #57534e;
          transition: all 0.22s ease;
        }
        .shelf-mode-btn.is-active {
          background: #d49a4c;
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(212, 154, 76, 0.32);
        }
        .shelf-top-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .shelf-bookmark-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.45rem 0.8rem;
          border-radius: 9999px;
          background: #ffffff;
          border: 1px solid #e7dfd3;
          color: #57534e;
          font-size: 0.82rem;
          font-weight: 700;
        }
        .shelf-bookmark-pill.has-items {
          color: var(--primary-andina);
          border-color: rgba(153, 59, 29, 0.35);
        }
        .shelf-external-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          background: var(--primary-andina);
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 600;
          transition: background 0.2s ease;
        }
        .shelf-external-pill:hover {
          background: var(--primary-hover);
        }

        /* Estante superior */
        .shelf-upper {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          padding: 1.5rem 2rem 0 2rem;
          align-items: end;
        }
        @media (min-width: 1024px) {
          .shelf-upper {
            grid-template-columns: 1.05fr 0.9fr 1.25fr;
            gap: 2rem;
            padding: 1.5rem 2.75rem 0 2.75rem;
          }
        }
        .shelf-upper-left {
          padding-bottom: 1.75rem;
        }
        .shelf-heading {
          font-size: clamp(1.9rem, 3vw, 2.5rem);
          line-height: 1.1;
          color: #1c1917;
          margin-bottom: 0.65rem;
        }
        .shelf-sub {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 1.25rem;
          max-width: 280px;
        }
        .shelf-search-box {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          background: #ffffff;
          border: 1px solid #e7dfd3;
          border-radius: 9999px;
          padding: 0.58rem 1rem;
          max-width: 290px;
          margin-bottom: 1rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
        }
        .shelf-search-icon {
          color: #a8a29e;
          flex-shrink: 0;
        }
        .shelf-search-box input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          font-size: 0.86rem;
          color: #1c1917;
          font-family: inherit;
        }
        .shelf-category-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
        .cat-chip {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.34rem 0.78rem;
          border-radius: 9999px;
          background: #f3ede3;
          color: #57534e;
          transition: all 0.2s ease;
        }
        .cat-chip:hover {
          background: #e9dfd0;
        }
        .cat-chip.is-active {
          background: #1c1917;
          color: #ffffff;
        }

        /* Libro protagonista en el centro */
        .shelf-featured-stage {
          display: flex;
          justify-content: center;
          align-items: flex-end;
          padding-top: 0.5rem;
        }
        .shelf-featured-book {
          animation: bookPopIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
          filter: drop-shadow(12px 10px 18px rgba(30, 18, 8, 0.28));
        }
        @keyframes bookPopIn {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Portada 3D reusable (foto o generada) */
        .book-cover-3d {
          position: relative;
          border-radius: 4px 10px 10px 4px;
          overflow: hidden;
          background: #29221e;
          box-shadow:
            inset 4px 0 8px rgba(255, 255, 255, 0.22),
            inset -2px 0 6px rgba(0, 0, 0, 0.25);
        }
        .book-cover-3d.is-lg {
          width: 215px;
          height: 310px;
        }
        .book-cover-3d.is-sm {
          width: 88px;
          height: 128px;
        }
        .book-cover-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .book-spine-sheen {
          position: absolute;
          inset: 0 auto 0 0;
          width: 12px;
          background: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.28) 0%,
            rgba(255, 255, 255, 0.22) 38%,
            rgba(0, 0, 0, 0.14) 72%,
            transparent 100%
          );
          pointer-events: none;
        }

        /* Portada editorial generada cuando no hay foto */
        .book-cover-editorial {
          width: 100%;
          height: 100%;
          padding: 1.1rem 0.9rem 0.9rem 1.15rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: #ffffff;
          position: relative;
        }
        .book-cover-3d.is-sm .book-cover-editorial {
          padding: 0.5rem 0.4rem 0.45rem 0.55rem;
        }
        .editorial-spine-line {
          position: absolute;
          inset: 0 auto 0 10px;
          width: 1px;
          background: rgba(255, 255, 255, 0.14);
        }
        .book-cover-3d.is-sm .editorial-spine-line {
          left: 6px;
        }
        .editorial-top-tag {
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          opacity: 0.95;
        }
        .book-cover-3d.is-sm .editorial-top-tag {
          font-size: 0.45rem;
        }
        .editorial-center-box {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .book-cover-3d.is-sm .editorial-center-box {
          gap: 0.22rem;
        }
        .editorial-rule {
          width: 24px;
          height: 2px;
          border-radius: 2px;
        }
        .book-cover-3d.is-sm .editorial-rule {
          width: 12px;
          height: 1.5px;
        }
        .editorial-title {
          color: #ffffff;
          font-size: 1.05rem;
          line-height: 1.22;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .book-cover-3d.is-sm .editorial-title {
          font-size: 0.56rem;
          line-height: 1.18;
          -webkit-line-clamp: 4;
        }
        .editorial-bottom {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .editorial-author {
          font-size: 0.72rem;
          color: rgba(255, 255, 255, 0.82);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .book-cover-3d.is-sm .editorial-author {
          font-size: 0.42rem;
        }
        .editorial-imprint {
          font-size: 0.55rem;
          letter-spacing: 0.12em;
          color: rgba(255, 255, 255, 0.55);
          font-weight: 700;
        }
        .book-cover-3d.is-sm .editorial-imprint {
          display: none;
        }

        /* Tarjetas laterales derechas */
        .shelf-right-cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.15rem;
          padding-bottom: 1.5rem;
          align-items: end;
        }
        @media (max-width: 540px) {
          .shelf-right-cards {
            grid-template-columns: 1fr;
          }
        }
        .shelf-side-card-wrap {
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }
        .side-vertical-label {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #8a8178;
          white-space: nowrap;
        }
        .shelf-gold-card {
          flex: 1;
          min-height: 215px;
          background: linear-gradient(180deg, #d89b48 0%, #c6842f 100%);
          color: #ffffff;
          border-radius: 16px;
          padding: 1.15rem 1rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-align: center;
          box-shadow: 0 14px 28px rgba(180, 115, 35, 0.24);
        }
        .gold-card-kicker {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          opacity: 0.9;
        }
        .gold-card-author {
          font-size: 1.05rem;
          line-height: 1.25;
          color: #ffffff;
        }
        .gold-card-country {
          font-size: 0.78rem;
          opacity: 0.92;
        }
        .gold-card-emblem {
          margin-top: 0.5rem;
          padding: 0.65rem 0.5rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.16);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.72rem;
          font-weight: 600;
        }

        .shelf-player-card {
          flex: 1;
          min-height: 215px;
          background: #ffffff;
          border: 1px solid #efe7da;
          border-radius: 16px;
          padding: 1.05rem 0.95rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          box-shadow: 0 14px 28px rgba(35, 24, 14, 0.08);
        }
        .player-book-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: #1c1917;
          line-height: 1.25;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .player-book-author {
          font-size: 0.7rem;
          color: #8a8178;
          margin-bottom: 0.35rem;
        }
        .player-disc {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          overflow: hidden;
          background: #f5efe6;
          border: 3px solid #f0e6d8;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }
        .player-disc img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .player-disc.is-spinning {
          animation: discSpin 14s linear infinite;
        }
        @keyframes discSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .player-progress-track {
          width: 100%;
          height: 3px;
          background: #efe7da;
          border-radius: 999px;
          overflow: hidden;
          margin: 0.65rem 0 0.55rem 0;
        }
        .player-progress-fill {
          height: 100%;
          width: 0%;
          background: #d49a4c;
          animation: shelfBarFill linear forwards;
        }
        .player-progress-fill.is-paused {
          animation-play-state: paused;
        }
        @keyframes shelfBarFill {
          from { width: 0%; }
          to { width: 100%; }
        }
        .player-controls {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .player-ctrl-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          color: #57534e;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .player-ctrl-btn:hover {
          background: #f3ede3;
          color: #1c1917;
        }
        .player-play-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #1c1917;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .player-play-btn:hover {
          background: var(--primary-andina);
          transform: scale(1.06);
        }

        /* Repisa física 3D */
        .shelf-ledge {
          height: 15px;
          background: linear-gradient(180deg, #ffffff 0%, #f1e9dd 65%, #dfd3c2 100%);
          border-top: 1px solid #ffffff;
          box-shadow: 0 18px 26px -8px rgba(45, 28, 12, 0.22);
          position: relative;
          z-index: 4;
        }

        /* Estante inferior */
        .shelf-lower {
          background: #ffffff;
          padding: 2rem 2rem 2.25rem 2rem;
        }
        @media (min-width: 1024px) {
          .shelf-lower {
            padding: 2.25rem 2.75rem 2.5rem 2.75rem;
          }
        }
        .shelf-lower-header {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .shelf-lower-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .lower-vertical-label {
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--primary-andina);
          background: rgba(153, 59, 29, 0.08);
          padding: 0.28rem 0.75rem;
          border-radius: 9999px;
        }
        .lower-count-note {
          font-size: 0.84rem;
          color: var(--text-muted);
        }
        .shelf-pagination {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .page-arrow-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid #e7dfd3;
          background: #fcfaf7;
          color: #1c1917;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .page-arrow-btn:hover {
          border-color: var(--primary-andina);
          color: var(--primary-andina);
        }
        .page-indicator {
          font-size: 0.82rem;
          font-weight: 700;
          color: #57534e;
          min-width: 48px;
          text-align: center;
        }

        .shelf-books-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 640px) {
          .shelf-books-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .shelf-books-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .shelf-books-grid.is-expanded {
          max-height: 540px;
          overflow-y: auto;
          padding-right: 0.5rem;
        }

        .shelf-book-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem;
          border-radius: 16px;
          border: 1px solid transparent;
          background: #fcfaf7;
          transition: all 0.25s ease;
        }
        .shelf-book-item:hover {
          background: #ffffff;
          border-color: #eadfce;
          box-shadow: 0 12px 24px -10px rgba(45, 28, 12, 0.14);
          transform: translateY(-2px);
        }
        .shelf-book-item.is-selected {
          background: #ffffff;
          border-color: #d49a4c;
          box-shadow: 0 12px 26px -8px rgba(212, 154, 76, 0.25);
        }
        .shelf-book-thumb-btn {
          flex-shrink: 0;
          padding: 0;
          filter: drop-shadow(6px 6px 10px rgba(30, 18, 8, 0.22));
          transition: transform 0.25s ease;
        }
        .shelf-book-item:hover .shelf-book-thumb-btn {
          transform: scale(1.04) rotate(-1.5deg);
        }
        .shelf-book-meta {
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.25rem;
        }
        .book-stars {
          display: flex;
          gap: 2px;
        }
        .shelf-book-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #1c1917;
          line-height: 1.25;
          cursor: pointer;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .shelf-book-title:hover {
          color: var(--primary-andina);
        }
        .shelf-book-author {
          font-size: 0.76rem;
          color: #8a8178;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
          margin-bottom: 0.25rem;
        }
        .shelf-buy-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.3rem 0.9rem;
          border-radius: 9999px;
          border: 1px solid #dfd3c2;
          font-size: 0.74rem;
          font-weight: 600;
          color: #57534e;
          background: #ffffff;
          transition: all 0.2s ease;
        }
        .shelf-buy-pill:hover {
          background: var(--primary-andina);
          border-color: var(--primary-andina);
          color: #ffffff;
        }
        .shelf-empty {
          text-align: center;
          padding: 2.5rem 1rem;
          color: var(--text-muted);
          font-size: 0.96rem;
        }
      `}</style>
    </section>
  );
}
