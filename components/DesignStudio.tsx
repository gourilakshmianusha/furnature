
import React, { useState } from 'react';
import { generateDesignPlan, generateMoodBoardImage } from '../services/geminiService';
import { DesignPlan } from '../types';

const DesignStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DesignPlan | null>(null);
  const [image, setImage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResult(null);
    setImage(null);

    try {
      const [plan, img] = await Promise.all([
        generateDesignPlan(prompt),
        generateMoodBoardImage(prompt)
      ]);
      setResult(plan);
      setImage(img);
    } catch (err) {
      console.error(err);
      alert("Something went wrong with the AI engine. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 serif">The AI Interior Studio</h2>
        <p className="text-neutral-500">Describe your indoor space, interior style, and mood to generate a custom blueprint. (Note: Interior design only)</p>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-100 mb-12">
        <form onSubmit={handleSubmit} className="p-8 md:p-12 border-b border-neutral-100">
          <label className="block text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4">Your Interior Vision</label>
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A minimalist Japandi living room with warm oak and forest green accents..."
              className="flex-1 bg-neutral-50 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-neutral-900 transition-all outline-none"
            />
            <button 
              disabled={loading}
              className={`bg-neutral-900 text-white px-10 py-4 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center min-w-[180px] ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-neutral-800'}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                'Generate Concept'
              )}
            </button>
          </div>
          <p className="mt-4 text-[10px] text-neutral-400 uppercase tracking-widest text-center md:text-left">Exclusively for interior spaces. Landscape or exterior requests will not be processed.</p>
        </form>

        {(loading || result) && (
          <div className="p-8 md:p-12">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 space-y-6">
                <div className="w-16 h-16 border-4 border-neutral-900/10 border-t-neutral-900 rounded-full animate-spin"></div>
                <div className="text-center">
                  <p className="font-serif italic text-xl">Crafting your interior sanctuary...</p>
                  <p className="text-neutral-400 text-sm mt-2">Our AI is analyzing interior color theory and spatial arrangements.</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in duration-700">
                <div className="space-y-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 block mb-2">Interior Style Profile</span>
                    <h3 className="text-3xl serif font-bold">{result?.style}</h3>
                    <p className="text-neutral-600 mt-4 leading-relaxed">{result?.description}</p>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 block mb-4">Interior Color Palette</span>
                    <div className="flex flex-wrap gap-3">
                      {result?.palette.map((color, idx) => (
                        <div key={idx} className="group relative">
                          <div 
                            className="w-16 h-16 rounded-2xl shadow-inner border border-black/5" 
                            style={{ backgroundColor: color }}
                          ></div>
                          <span className="absolute top-full left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity mt-1 font-mono uppercase">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 block mb-4">Furniture & Indoor Textures</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {result?.furnitureSuggestions.map((item, idx) => (
                        <li key={idx} className="flex items-center space-x-3 text-neutral-700 bg-neutral-50 p-3 rounded-xl border border-neutral-100">
                          <i className="fas fa-couch text-neutral-400 text-xs"></i>
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-600 block mb-2">Indoor Lighting Tip</span>
                    <p className="text-amber-900 text-sm italic">{result?.lightingAdvice}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 block mb-4">Interior Concept Visualization</span>
                  <div className="rounded-3xl overflow-hidden shadow-2xl bg-neutral-100 aspect-video relative group">
                    {image ? (
                      <img src={image} alt="AI Generated Interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400 space-y-3">
                        <i className="fas fa-image text-4xl"></i>
                        <p className="text-sm">Generating visualization...</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DesignStudio;
