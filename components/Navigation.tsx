import React from 'react';
import { X } from 'lucide-react';
import { getPortfolioSections } from '../constants.tsx';
import { Language } from '../types.ts';

interface NavigationProps {
  onSelectSection: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onZoomImage?: (url: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ onSelectSection, isOpen, onClose, language, setLanguage, onZoomImage }) => {
  const sections = getPortfolioSections(language, onZoomImage);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className={`fixed inset-0 z-[150] bg-stone-50/98 dark:bg-darkBg/98 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <button 
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-8 right-8 p-6 text-stone-400 dark:text-stone-500 hover:text-stone-800 dark:hover:text-stone-100 transition-all duration-300 focus:outline-none z-[200] cursor-pointer flex items-center justify-center rounded-full active:scale-90"
        aria-label="Close menu"
      >
         <X size={40} strokeWidth={1} />
      </button>

      <nav className="flex flex-col space-y-6 md:space-y-8 text-center relative z-[160]">
        {sections.map((section, idx) => (
          <button
            key={section.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectSection(section.id);
            }}
            style={{ transitionDelay: `${200 + idx * 50}ms` }}
            className={`text-3xl md:text-5xl font-light text-stone-800 dark:text-stone-200 hover:text-stone-400 dark:hover:text-stone-500 transition-all duration-500 tracking-tight cursor-pointer transform active:scale-95 ${
              isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {section.title}
          </button>
        ))}
      </nav>

      {/* Footer in Menu - Only language toggle remains */}
      <div className={`absolute bottom-12 flex flex-col items-center gap-8 z-[160] transition-all duration-700 delay-500 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex gap-10 max-md:landscape:hidden">
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLanguage('en');
            }}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${language === 'en' ? 'opacity-100 scale-110' : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0'}`}
          >
            <span className="text-xl">🇬🇧</span>
            <span className="text-[10px] tracking-widest text-stone-400 dark:text-stone-600 uppercase font-medium">EN</span>
          </button>
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLanguage('sk');
            }}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${language === 'sk' ? 'opacity-100 scale-110' : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0'}`}
          >
            <span className="text-xl">🇸🇰</span>
            <span className="text-[10px] tracking-widest text-stone-400 dark:text-stone-600 uppercase font-medium">SK</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navigation;