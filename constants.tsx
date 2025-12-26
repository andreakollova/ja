import { useState } from 'react';
import { SectionContent, Language } from './types.ts';

export const GAME_CONFIG = {
  speed: 4,
  segmentSize: 12,
  gridSize: 20,
  colorSnake: '#a8a29e',
  colorFood: '#78716c',
  colorBackground: '#fafaf9',
};

export const PORTRAIT_URL = "/andrea-kollova.jpg";
export const HOCKEY_URL = "/andrea-kollova-hokej.jpg";

export const SOCIAL_LINKS = {
  email: "mailto:ahoj@andreakollova.sk"
};

export const TRANSLATIONS = {
  en: {
    heroTitle: "I’m Andrea",
    heroSubtitle: "Full-Stack Developer",
    heroDesktop: "MOVE THE SNAKE TO EXPLORE",
    heroMobile: "TAP TO EXPLORE",
    menu: {
      about: "About",
      skills: "Skills",
      work: "Selected Work",
      experience: "Experience",
      contact: "Contact"
    }
  },
  sk: {
    heroTitle: "Som Andrea",
    heroSubtitle: "Full-Stack Developer",
    heroDesktop: "POHYBOM HADÍKA PRESKÚMAJ WEB",
    heroMobile: "KLIKNI PRE PRIESKUM",
    menu: {
      about: "O mne",
      skills: "Zručnosti",
      work: "Vybrané práce",
      experience: "Skúsenosti",
      contact: "Kontakt"
    }
  }
};

const AboutContent = ({ isEn, onZoomImage }: { isEn: boolean; onZoomImage?: (url: string) => void }) => {
  const [showFunFact, setShowFunFact] = useState(false);

  return (
    <div className="space-y-12 max-w-5xl">
      <div className="space-y-8">
        <p className="text-3xl md:text-4xl font-light leading-tight text-stone-950 dark:text-stone-100 transition-colors duration-500">
          {isEn 
            ? "I’m Andrea Kollová, a full-stack developer specializing in modern web application development (frontend, backend)."
            : "Som Andrea Kollová a venujem sa vývoju moderných webových aplikácií (frontend, backend)."}
        </p>
        <p className="text-base md:text-lg font-light leading-relaxed text-stone-800 dark:text-stone-300 max-w-3xl transition-colors duration-500">
          {isEn
            ? "My approach to development is rooted in the belief that clean code is just as important as clean design. I strive to make every digital interaction feel intentional and seamless."
            : "Zameriam sa na tvorbu prehľadného a udržateľného kódu s dôrazom na architektúru a dlhodobú rozšíriteľnosť. Pri návrhu zohľadňujem celý životný cyklus riešenia - od konceptu až po jeho ďalší rozvoj."}
        </p>
      </div>

      <div className="pt-2">
        <button 
          onClick={() => setShowFunFact(!showFunFact)}
          className="text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-white text-[10px] tracking-[0.3em] uppercase flex items-center gap-4 transition-all duration-300 group"
        >
          <div className={`w-6 h-6 rounded-full border border-stone-300 dark:border-stone-800 flex items-center justify-center transition-all duration-500 group-hover:border-stone-950 dark:group-hover:border-stone-400 ${showFunFact ? 'rotate-180 bg-stone-950 dark:bg-stone-100 border-stone-950 dark:border-stone-100' : ''}`}>
             <div className={`w-1 h-1 rounded-full transition-colors duration-500 ${showFunFact ? 'bg-stone-50 dark:bg-stone-900' : 'bg-stone-400 dark:bg-stone-600 group-hover:bg-stone-50 dark:group-hover:border-stone-400'}`} />
          </div>
          {isEn ? "View a fun fact" : "Malá zaujímavosť"}
        </button>
        
        <div className={`mt-8 overflow-hidden transition-all duration-1000 ease-in-out ${showFunFact ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-row gap-5 md:gap-8 items-center bg-stone-100/50 dark:bg-white/5 p-5 md:p-8 rounded-2xl border border-stone-200/50 dark:border-stone-800/20">
            <img 
              src={HOCKEY_URL} 
              alt="andrea kollova hokej" 
              onClick={() => onZoomImage?.(HOCKEY_URL)}
              className="w-20 h-20 md:w-32 md:h-32 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700 shadow-sm flex-shrink-0 cursor-zoom-in"
            />
            <div className="space-y-1 md:space-y-2">
              <span className="text-[10px] tracking-widest text-stone-600 dark:text-stone-500 uppercase font-medium hidden md:block">
                {isEn ? "ATHLETE BACKGROUND" : "Športové zázemie"}
              </span>
              <p className="text-sm md:text-base font-light text-stone-800 dark:text-stone-300 italic leading-relaxed transition-colors duration-500">
                {isEn 
                  ? "During my studies, I actively competed at the international level as part of the Slovak national hockey team." 
                  : "Počas štúdia som sa aktívne venovala hokeju, zároveň som pôsobila ako hráčka slovenskej reprezentácie."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const getPortfolioSections = (lang: Language, onZoomImage?: (url: string) => void): SectionContent[] => {
  const isEn = lang === 'en';

  return [
    {
      id: 'about',
      title: isEn ? 'About' : 'O mne',
      type: 'about',
      content: <AboutContent isEn={isEn} onZoomImage={onZoomImage} />,
    },
    {
      id: 'skills',
      title: isEn ? 'Skills' : 'Zručnosti',
      type: 'skills',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-light">
          <div>
            <h3 className="text-stone-600 dark:text-stone-500 uppercase tracking-widest text-[10px] mb-6 font-medium">Frontend</h3>
            <ul className="space-y-3 text-lg text-stone-900 dark:text-stone-200">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> React & Next.js</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> TypeScript / JS</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> Tailwind CSS</li>
            </ul>
          </div>
          <div>
            <h3 className="text-stone-600 dark:text-stone-500 uppercase tracking-widest text-[10px] mb-6 font-medium">
              {isEn ? "Backend & Tools" : "Backend a nástroje"}
            </h3>
            <ul className="space-y-3 text-lg text-stone-900 dark:text-stone-200">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> Node.js / Python</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> PostgreSQL / SQL</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-600"></span> DBeaver & Git</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'work',
      title: isEn ? 'Selected Work' : 'Vybrané práce',
      type: 'work',
      content: (
        <div className="py-12 flex flex-col md:flex-row items-center justify-around gap-16 md:gap-24 transition-all duration-700">
           {/* LOGO 1: ANTIK SOLAR - Light gray in dark mode via filtered opacity over invert */}
           <img 
              src="https://antiksolar.sk/cdn/shop/files/4324234_310x.png?v=1762264841" 
              alt="Antik Solar" 
              className="h-10 md:h-14 w-auto object-contain grayscale brightness-0 opacity-60 dark:invert dark:opacity-70"
           />
           
           {/* LOGO 2: DENNO - Light gray in dark mode via filtered opacity over invert */}
           <img 
              src="https://cdn.shopify.com/s/files/1/0804/4226/1839/files/54325342.png?v=1764569599" 
              alt="Denno" 
              className="h-12 md:h-18 w-auto object-contain grayscale brightness-0 opacity-60 dark:invert dark:opacity-70"
           />

           {/* LOGO 3: SPORTQO - Light gray in dark mode via filtered opacity over invert */}
           <img 
              src="https://sportqo.com/assets/brand_logo-93a425fd.png" 
              alt="Sportqo" 
              className="h-8 md:h-12 w-auto object-contain grayscale brightness-0 opacity-60 dark:invert dark:opacity-70"
           />
        </div>
      ),
    },
    {
      id: 'experience',
      title: isEn ? 'Experience' : 'Skúsenosti',
      type: 'experience',
      content: (
        <div className="space-y-12">
          <div className="space-y-2 border-l border-stone-200 dark:border-stone-800 pl-8 relative">
            <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-stone-300 dark:bg-stone-700" />
            <span className="text-[10px] tracking-widest text-stone-500 uppercase">2022 — PRESENT</span>
            <h4 className="text-xl font-bold text-stone-900 dark:text-stone-100">Full Stack Developer</h4>
            <p className="text-stone-800 dark:text-stone-300 font-normal">ANTIK Telecom</p>
          </div>
          <div className="space-y-2 border-l border-stone-200 dark:border-stone-800 pl-8 relative">
            <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-stone-300 dark:bg-stone-700" />
            <span className="text-[10px] tracking-widest text-stone-500 uppercase">2019 — PRESENT</span>
            <h4 className="text-xl font-bold text-stone-900 dark:text-stone-100">Full Stack Developer</h4>
            <p className="text-stone-800 dark:text-stone-300 font-normal">DRIXTON Studio</p>
          </div>
          <div className="space-y-2 border-l border-stone-200 dark:border-stone-800 pl-8 relative">
            <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-stone-300 dark:bg-stone-700" />
            <span className="text-[10px] tracking-widest text-stone-500 uppercase">2017 — 2019</span>
            <h4 className="text-xl font-bold text-stone-900 dark:text-stone-100">Junior Developer</h4>
            <p className="text-stone-800 dark:text-stone-300 font-normal">Freelance</p>
          </div>
        </div>
      ),
    },
    {
      id: 'contact',
      title: isEn ? 'Contact' : 'Kontakt',
      type: 'contact',
      content: (
        <div className="space-y-8 pt-4">
          <p className="text-2xl md:text-3xl font-light text-stone-900 dark:text-stone-100">
            {isEn ? "Let’s work together." : "Poďme spolupracovať."}
          </p>
          
          <a 
            href={SOCIAL_LINKS.email} 
            className="block text-xl md:text-2xl font-light text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors w-fit underline underline-offset-8 decoration-stone-200 dark:decoration-stone-800 hover:decoration-stone-400"
          >
            ahoj@andreakollova.sk
          </a>

          <div className="flex items-center gap-3 pt-10">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-[10px] md:text-xs tracking-[0.2em] text-stone-500 uppercase font-medium">
              {isEn ? "AVAILABLE FOR WORK" : "K DISPOZÍCII PRE PROJEKTY"}
            </span>
          </div>
        </div>
      ),
    },
  ];
};