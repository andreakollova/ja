import React, { useEffect, useState } from 'react';
import { SectionContent } from '../types.ts';
import { X } from 'lucide-react';
import { PORTRAIT_URL } from '../constants.tsx';

interface ModalProps {
  section: SectionContent | null;
  onClose: () => void;
  onZoomImage?: (url: string) => void;
}

const Modal: React.FC<ModalProps> = ({ section, onClose, onZoomImage }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (section) {
      const timer = setTimeout(() => setIsVisible(true), 10);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [section]);

  if (!section) return null;

  return (
    <div 
      className={`fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-12 transition-all duration-700 ease-out ${
        isVisible 
          ? 'bg-stone-50 dark:bg-darkBg opacity-100' 
          : 'bg-transparent opacity-0 pointer-events-none'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className={`w-full max-w-3xl max-h-[90vh] overflow-y-auto transform transition-all duration-700 delay-100 ease-out modal-content scrollbar-hide ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex justify-between items-center mb-10 border-b border-stone-200 dark:border-stone-800 pb-6 sticky top-0 bg-stone-50 dark:bg-darkBg z-20 transition-colors duration-500">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl md:text-5xl font-extralight tracking-tight text-stone-950 dark:text-white">
              {section.title}
            </h2>
            {section.id === 'about' && (
              <img 
                src={PORTRAIT_URL} 
                alt="andrea kollova" 
                onClick={() => onZoomImage?.(PORTRAIT_URL)}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border border-stone-200 dark:border-stone-800 shadow-sm transition-colors duration-500 cursor-zoom-in hover:scale-110 transition-transform"
              />
            )}
          </div>
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="p-4 rounded-full hover:bg-stone-200 dark:hover:bg-stone-800 transition-all duration-300 text-stone-900 dark:text-stone-300 hover:text-black dark:hover:text-white focus:outline-none z-30 active:scale-90 cursor-pointer"
            aria-label="Close"
          >
            <X size={36} strokeWidth={1} />
          </button>
        </div>

        <div className="pb-16 px-1 relative z-10 text-stone-900 dark:text-stone-200 transition-colors duration-500">
          {section.content}
        </div>
      </div>
    </div>
  );
};

export default Modal;