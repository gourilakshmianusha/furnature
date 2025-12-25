
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const navItems: { label: string; view: AppView }[] = [
    { label: 'Home', view: 'home' },
    { label: 'About', view: 'about' },
    { label: 'Services', view: 'services' },
    { label: 'Studio', view: 'studio' },
    { label: 'Portfolios', view: 'gallery' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200 py-4 px-6 md:px-12 flex items-center justify-between">
      <div 
        className="flex items-center space-x-2 cursor-pointer"
        onClick={() => setView('home')}
      >
        <div className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center text-white text-xl font-bold italic serif">V</div>
        <span className="text-xl font-bold tracking-tight serif uppercase">Vivre <span className="text-neutral-500 font-light tracking-widest">Interiors</span></span>
      </div>

      <nav className="hidden lg:flex items-center space-x-8 text-[10px] font-bold uppercase tracking-[0.2em]">
        {navItems.map((item) => (
          <button 
            key={item.view}
            onClick={() => setView(item.view)}
            className={`${currentView === item.view ? 'text-neutral-900' : 'text-neutral-400'} hover:text-neutral-900 transition-colors relative group`}
          >
            {item.label}
            {currentView === item.view && (
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-neutral-900"></span>
            )}
          </button>
        ))}
      </nav>

      <button 
        onClick={() => setView('chat')}
        className="bg-neutral-900 text-white px-6 py-2 text-xs font-bold uppercase tracking-widest rounded-full hover:bg-neutral-700 transition-all transform hover:scale-105 active:scale-95 shadow-lg"
      >
        AI Consult
      </button>
    </header>
  );
};

export default Header;
