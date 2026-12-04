import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroCover from './components/HeroCover';
import Hero from './components/Hero';
import About from './components/About';
import Heritage from './components/Heritage';
import Culture from './components/Culture';
import SocialImpact from './components/SocialImpact';
import Bookstore from './components/Bookstore';
import Collaborate from './components/Collaborate';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SpacesPage from './components/SpacesPage';

function getPageFromHash() {
  const hash = window.location.hash || '';
  if (hash === '#/espacios' || hash.startsWith('#/espacios/')) {
    return 'espacios';
  }
  return 'home';
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => getPageFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      setCurrentPage(nextPage);

      if (nextPage === 'espacios') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const rawHash = window.location.hash;
      if (!rawHash || rawHash === '#' || rawHash === '#inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetId = rawHash.replace('#', '');
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="app-container">
      {/* 00 - Barra de navegación */}
      <Navbar currentPage={currentPage} />

      {currentPage === 'espacios' ? (
        <main>
          <SpacesPage />
        </main>
      ) : (
        <main>
          {/* 00 · Portada animada a pantalla completa */}
          <HeroCover />

          {/* 01 · Presentación e Indicadores */}
          <Hero />

          {/* 02 · Nosotros e Historia */}
          <About />

          {/* 03 · Patrimonio (+300.000 ejemplares y 6 países) */}
          <Heritage />

          {/* 04 · Cultura y Actividades */}
          <Culture />

          {/* 05 · Impacto Social y Público */}
          <SocialImpact />

          {/* 06 · Librería y Publicaciones */}
          <Bookstore />

          {/* 07 · Colabora / Alianzas / Proyección */}
          <Collaborate />

          {/* 08 · Contacto y Ubicación */}
          <Contact />
        </main>
      )}

      {/* Pie de página institucional */}
      <Footer />
    </div>
  );
}

export default App;
