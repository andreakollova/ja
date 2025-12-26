import { useState, useEffect } from 'react';
import { Language } from '../types.ts';
import { TRANSLATIONS } from '../constants.tsx';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, MousePointer2 } from 'lucide-react';

interface HeroProps {
  hasStarted: boolean;
  language: Language;
  isDarkMode: boolean;
}

export default function Hero({ hasStarted, language, isDarkMode }: HeroProps) {
  const t = TRANSLATIONS[language];
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInstructions(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!t) return null;

  return (
    <div 
      className={`absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none transition-all duration-1000 ease-in-out ${
        hasStarted ? 'opacity-30 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="text-center space-y-4 px-4 mb-24">
        <h1 className="text-6xl md:text-8xl font-thin tracking-tight text-stone-950 dark:text-white whitespace-nowrap transition-colors duration-500">
          {t.heroTitle}
        </h1>
        <p className="text-xs sm:text-base md:text-2xl font-light tracking-[0.2em] text-stone-400 dark:text-stone-500 uppercase ml-1 transition-colors duration-500">
          {t.heroSubtitle}
        </p>
      </div>
      
      <div className={`absolute bottom-8 md:bottom-16 flex flex-col items-center space-y-6 transition-all duration-1000 ${
        showInstructions && !hasStarted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        
        <div className="hidden md:flex flex-col items-center space-y-4">
          <div className="grid grid-cols-3 gap-1.5">
            <div />
            <div className={`w-8 h-8 rounded border flex items-center justify-center ${isDarkMode ? 'border-stone-800 animate-key-up-dark' : 'border-stone-400 animate-key-up'}`}>
              <ChevronUp size={14} className="text-stone-700 dark:text-stone-400" />
            </div>
            <div />
            <div className={`w-8 h-8 rounded border flex items-center justify-center ${isDarkMode ? 'border-stone-800 animate-key-left-dark' : 'border-stone-400 animate-key-left'}`}>
              <ChevronLeft size={14} className="text-stone-700 dark:text-stone-400" />
            </div>
            <div className={`w-8 h-8 rounded border flex items-center justify-center ${isDarkMode ? 'border-stone-800 animate-key-down-dark' : 'border-stone-400 animate-key-down'}`}>
              <ChevronDown size={14} className="text-stone-700 dark:text-stone-400" />
            </div>
            <div className={`w-8 h-8 rounded border flex items-center justify-center ${isDarkMode ? 'border-stone-800 animate-key-right-dark' : 'border-stone-400 animate-key-right'}`}>
              <ChevronRight size={14} className="text-stone-700 dark:text-stone-400" />
            </div>
          </div>
          <p className="text-[10px] font-light tracking-[0.3em] text-stone-600 dark:text-stone-500 uppercase">
            {t.heroDesktop}
          </p>
        </div>

        <div className="md:hidden flex flex-col items-center space-y-6">
          <div className="relative flex items-center justify-center">
             <div className="absolute w-12 h-12 rounded-full border border-stone-400 dark:border-stone-700 animate-ping opacity-20" />
             <div className="absolute w-12 h-12 rounded-full border border-stone-300 dark:border-stone-800 animate-pulse scale-125" />
             <MousePointer2 size={20} className="text-stone-700 dark:text-stone-400 animate-bounce" />
          </div>
          <p className="text-[10px] font-light tracking-[0.3em] text-stone-600 dark:text-stone-500 uppercase pt-4">
            {t.heroMobile}
          </p>
        </div>
      </div>
    </div>
  );
}