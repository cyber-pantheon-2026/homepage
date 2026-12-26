import React, { useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import PaperDefs from './components/PaperDefs';
import VioletCanvas from './components/VioletCanvas';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Videos from './pages/Videos';
import Games from './pages/Games';
import GameDetail from './pages/GameDetail';
import Manga from './pages/Manga';
import MangaSeries from './pages/MangaSeries';
import MangaReader from './pages/MangaReader';
import Plugins from './pages/Plugins';
import Characters from './pages/Characters';
import CharacterWiki from './pages/CharacterWiki';
import About from './pages/About';
import PrivacyRemote from './pages/PrivacyRemote';

function ScrollToTop({ mainRef }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, mainRef]);
  return null;
}

export default function App() {
  const mainRef = useRef(null);

  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop mainRef={mainRef} />
        <PaperDefs />
        <VioletCanvas />
        <div className="app-shell">
          <Navbar />
          <main ref={mainRef} id="main-content" className="main-content" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/games" element={<Games />} />
              <Route path="/games/:slug" element={<GameDetail />} />
              <Route path="/manga" element={<Manga />} />
              <Route path="/manga/:seriesId" element={<MangaSeries />} />
              <Route path="/manga/:seriesId/:chapterId" element={<MangaReader />} />
              <Route path="/plugins" element={<Plugins />} />
              <Route path="/characters" element={<Characters />} />
              <Route path="/characters/:slug" element={<CharacterWiki />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy/remote" element={<PrivacyRemote />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
