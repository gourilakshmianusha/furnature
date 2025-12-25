
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DesignStudio from './components/DesignStudio';
import Portfolio from './components/Portfolio';
import ChatBot from './components/ChatBot';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Contact from './components/Contact';
import { AppView } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');

  const renderContent = () => {
    switch(view) {
      case 'studio':
        return <DesignStudio />;
      case 'gallery':
        return <Portfolio />;
      case 'about':
        return <AboutUs />;
      case 'services':
        return <Services />;
      case 'contact':
        return <Contact />;
      case 'chat':
        return (
          <div className="min-h-[70vh] flex items-center justify-center p-6 text-center">
            <div className="max-w-md">
              <div className="w-20 h-20 bg-neutral-900 text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                <i className="fas fa-comment-dots text-3xl"></i>
              </div>
              <h2 className="text-3xl serif font-bold mb-4">Chat Consultation</h2>
              <p className="text-neutral-500 mb-8 leading-relaxed">Our AI design specialist is available via the floating button on your screen for a real-time, deep design dialogue.</p>
              <button 
                onClick={() => setView('studio')}
                className="bg-neutral-900 text-white px-8 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-all shadow-lg"
              >
                Go to AI Studio
              </button>
            </div>
          </div>
        );
      default:
        return (
          <>
            <Hero onStart={() => setView('studio')} />
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="animate-in slide-in-from-left duration-700">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block mb-4">Our Philosophy</span>
                <h2 className="text-4xl md:text-5xl font-bold serif mb-6 leading-tight">Design is not just what it looks like, <span className="italic font-light">but how it feels.</span></h2>
                <p className="text-neutral-500 text-lg leading-relaxed mb-8">At Vivre, we bridge the gap between human intuition and algorithmic precision. Our AI assistants analyze millions of design patterns to suggest a workspace, living area, or bedroom that resonates with your unique soul.</p>
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-bold text-2xl serif">2k+</h4>
                    <p className="text-xs uppercase tracking-widest text-neutral-400">Styles Mastered</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-2xl serif">98%</h4>
                    <p className="text-xs uppercase tracking-widest text-neutral-400">Client Satisfaction</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <button 
                    onClick={() => setView('gallery')}
                    className="bg-neutral-900 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:shadow-xl transition-all"
                  >
                    Explore Collection
                  </button>
                  <button 
                    onClick={() => setView('about')}
                    className="border border-neutral-200 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-neutral-50 transition-all"
                  >
                    Our Story
                  </button>
                </div>
              </div>
              <div className="relative animate-in slide-in-from-right duration-700">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" alt="Designer Sketching" />
                </div>
                <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl max-w-xs border border-neutral-100 hidden md:block animate-in zoom-in duration-1000 delay-300">
                  <div className="flex items-center space-x-2 mb-4">
                    {[1, 2, 3, 4, 5].map(i => <i key={i} className="fas fa-star text-yellow-400 text-xs"></i>)}
                  </div>
                  <p className="text-sm italic text-neutral-600 font-light leading-relaxed">"The AI Studio suggested a palette I never would have considered. It transformed my dark living room into a radiant sanctuary."</p>
                  <p className="mt-4 font-bold text-xs uppercase tracking-widest">— Julianne Moore</p>
                </div>
              </div>
            </section>
            <Portfolio />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-neutral-900 selection:text-white">
      <Header currentView={view} setView={setView} />
      
      <main className="flex-1 overflow-x-hidden">
        {renderContent()}
      </main>

      <footer className="bg-neutral-950 text-white py-24 px-6 md:px-12 mt-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl serif font-bold mb-6">VIVRE <span className="font-light opacity-50">INTERIORS</span></h2>
            <p className="text-neutral-500 max-w-sm mb-8 leading-relaxed">Architecting the future of human habitation through artistic vision and artificial intelligence.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors"><i className="fa-brands fa-instagram text-xl"></i></a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors"><i className="fa-brands fa-pinterest text-xl"></i></a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors"><i className="fa-brands fa-linkedin text-xl"></i></a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors"><i className="fa-brands fa-houzz text-xl"></i></a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-white/50">Company</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-neutral-400">
              <li><button onClick={() => setView('about')} className="hover:text-white transition-colors">Our Story</button></li>
              <li><button onClick={() => setView('services')} className="hover:text-white transition-colors">Our Process</button></li>
              <li><button onClick={() => setView('gallery')} className="hover:text-white transition-colors">Portfolios</button></li>
              <li><button onClick={() => setView('contact')} className="hover:text-white transition-colors">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-white/50">Newsletter</h4>
            <p className="text-xs text-neutral-500 mb-4 leading-relaxed">Receive the latest insights in luxury design and AI innovation.</p>
            <div className="flex space-x-2">
              <input type="email" placeholder="Email Address" className="bg-neutral-900 border-none px-4 py-3 rounded-lg text-xs w-full focus:ring-1 focus:ring-white transition-all outline-none" />
              <button className="bg-white text-neutral-950 px-4 py-3 rounded-lg text-[10px] font-bold uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-24 mt-24 border-t border-white/5 text-[10px] text-neutral-600 flex flex-col md:flex-row justify-between uppercase tracking-[0.2em]">
          <p>© 2024 VIVRE INTERIORS AI. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
