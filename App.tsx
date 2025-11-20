
import React, { useState, useRef, useEffect } from 'react';
import { RudeToAI } from './components/RudeToAI';
import { RudeToHumans } from './components/RudeToHumans';

function App() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeApp, setActiveApp] = useState<'ai' | 'human'>('ai');

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const width = scrollRef.current.offsetWidth;
    
    // Simple threshold to determine active app
    if (scrollLeft > width / 2) {
      if (activeApp !== 'human') setActiveApp('human');
    } else {
      if (activeApp !== 'ai') setActiveApp('ai');
    }
  };

  const scrollToApp = (app: 'ai' | 'human') => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.offsetWidth;
    scrollRef.current.scrollTo({
      left: app === 'human' ? width : 0,
      behavior: 'smooth'
    });
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') scrollToApp('human');
      if (e.key === 'ArrowLeft') scrollToApp('ai');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      
      {/* Floating Navigation Pill */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-black/80 backdrop-blur-md border border-white/20 rounded-full p-1.5 flex items-center gap-1 shadow-2xl">
        <button 
          onClick={() => scrollToApp('ai')}
          className={`
            px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest transition-all
            ${activeApp === 'ai' ? 'bg-rude-yellow text-black shadow-[0_0_10px_#ffde00]' : 'text-gray-400 hover:text-white'}
          `}
        >
          Rude to AI
        </button>
        <div className="w-px h-4 bg-white/20 mx-1"></div>
        <button 
           onClick={() => scrollToApp('human')}
           className={`
            px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest transition-all
            ${activeApp === 'human' ? 'bg-red-600 text-white shadow-[0_0_10px_#dc2626]' : 'text-gray-400 hover:text-white'}
          `}
        >
          Rude to Humans
        </button>
      </nav>

      {/* Swipe Hint (fades out) */}
      <div className={`fixed top-20 left-1/2 -translate-x-1/2 z-[90] text-white/30 text-[10px] uppercase tracking-[0.2em] font-mono pointer-events-none transition-opacity duration-1000 ${activeApp === 'ai' ? 'opacity-100 animate-pulse' : 'opacity-0'}`}>
        ← Swipe to Switch →
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex w-full h-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory hide-scrollbar scroll-smooth"
      >
        {/* AI Page Wrapper */}
        <div className="min-w-full w-full h-full snap-start flex-shrink-0 overflow-hidden">
          <RudeToAI />
        </div>

        {/* Human Page Wrapper */}
        <div className="min-w-full w-full h-full snap-start flex-shrink-0 overflow-hidden">
          <RudeToHumans />
        </div>
      </div>
    </div>
  );
}

export default App;
