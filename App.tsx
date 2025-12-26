import { useState, useCallback, useEffect } from 'react';
import SnakeCanvas from './components/SnakeCanvas.tsx';
import Modal from './components/Modal.tsx';
import Hero from './components/Hero.tsx';
import Navigation from './components/Navigation.tsx';
import { getPortfolioSections } from './constants.tsx';
import { SectionContent, Language } from './types.ts';
import { Sun, Moon, X } from 'lucide-react';

function App() {
  const [hasInteractionStarted, setHasInteractionStarted] = useState(false);
  const [currentSection, setCurrentSection] = useState<SectionContent | null>(null);
  const [modalSource, setModalSource] = useState<'game' | 'menu'>('game');
  const [sectionIndex, setSectionIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [resetKey] = useState(0);
  const [language, setLanguage] = useState<Language>('en');
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  const handleInteractionStart = useCallback(() => {
    if (!hasInteractionStarted) {
      setHasInteractionStarted(true);
    }
  }, [hasInteractionStarted]);

  const handleEat = useCallback(() => {
    const sections = getPortfolioSections(language, setZoomedImage);
    const sectionToShow = sections[sectionIndex];
    setModalSource('game');
    setCurrentSection(sectionToShow);
    setSectionIndex((prev) => (prev + 1) % sections.length);
  }, [sectionIndex, language]);

  const handleMenuHit = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setCurrentSection(null);
    if (modalSource === 'menu') {
      setIsMenuOpen(true);
    }
  }, [modalSource]);

  const handleCloseMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleSelectSection = useCallback((id: string) => {
    const sections = getPortfolioSections(language, setZoomedImage);
    const section = sections.find((s) => s.id === id);
    if (section) {
      setModalSource('menu');
      setCurrentSection(section);
      setHasInteractionStarted(true);
      setIsMenuOpen(false); 
    }
  }, [language]);

  return (
    <div className={`relative w-full h-screen overflow-hidden transition-colors duration-700 ${isDarkMode ? 'bg-darkBg' : 'bg-stone-50'}`}>
      <SnakeCanvas 
        isPaused={!!currentSection || isMenuOpen || !!zoomedImage} 
        onEat={handleEat}
        onInteractionStart={handleInteractionStart}
        onMenuHit={handleMenuHit}
        onThemeToggle={toggleTheme}
        resetKey={resetKey}
        isDarkMode={isDarkMode}
      />
      
      <button
        onClick={toggleTheme}
        className="absolute top-8 left-8 p-3 z-[100] transition-all duration-300 rounded-full hover:bg-stone-200/50 dark:hover:bg-stone-800/50 text-stone-400 dark:text-stone-500 focus:outline-none"
        aria-label="Toggle theme"
      >
        {isDarkMode ? <Sun size={24} strokeWidth={1.5} /> : <Moon size={24} strokeWidth={1.5} />}
      </button>
      
      <Hero hasStarted={hasInteractionStarted} language={language} isDarkMode={isDarkMode} />
      
      <Navigation 
        isOpen={isMenuOpen} 
        onClose={handleCloseMenu} 
        onSelectSection={handleSelectSection} 
        language={language}
        setLanguage={setLanguage}
        onZoomImage={setZoomedImage}
      />

      <Modal 
        section={currentSection} 
        onClose={handleCloseModal}
        onZoomImage={setZoomedImage}
      />

      {/* Image Lightbox */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-20 animate-in fade-in duration-300 cursor-zoom-out"
          onClick={() => setZoomedImage(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
            onClick={() => setZoomedImage(null)}
          >
            <X size={48} strokeWidth={1} />
          </button>
          <img 
            src={zoomedImage} 
            alt="Enlarged view" 
            className="max-w-full max-h-full object-contain rounded-sm shadow-2xl animate-in zoom-in-95 duration-500"
          />
        </div>
      )}
    </div>
  );
}

export default App;