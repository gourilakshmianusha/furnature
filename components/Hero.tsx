
import React from 'react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover filter brightness-50"
        />
      </div>
      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl mb-6 font-bold leading-tight">
          Redefining Spaces <br />
          <span className="italic serif font-light">with Intelligent Design</span>
        </h1>
        <p className="text-lg md:text-xl mb-10 text-neutral-200 font-light max-w-2xl mx-auto">
          Experience the intersection of luxury architecture and artificial intelligence. Create your dream space in seconds with our bespoke AI design tools.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onStart}
            className="bg-white text-neutral-900 px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-neutral-200 transition-all shadow-xl"
          >
            Enter Studio
          </button>
          <button className="border border-white/50 backdrop-blur-sm text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all">
            View Portfolios
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
