
import React from 'react';

const portfolios = [
  {
    title: "Minimalist Loft",
    location: "Stockholm, Sweden",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1200",
    tags: ["Minimalist", "Scandinavian"]
  },
  {
    title: "The Industrial Suite",
    location: "Brooklyn, NY",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    tags: ["Industrial", "Urban"]
  },
  {
    title: "Mid-Century Modern Retreat",
    location: "Palm Springs, CA",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200",
    tags: ["Mid-Century", "Modern"]
  },
  {
    title: "Coastal Villa",
    location: "Santorini, Greece",
    image: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&q=80&w=1200",
    tags: ["Coastal", "Luxury"]
  },
  {
    title: "Emerald Penthouse",
    location: "Singapore",
    image: "https://images.unsplash.com/photo-1600566753190-17f0bbc2249b?auto=format&fit=crop&q=80&w=1200",
    tags: ["Art Deco", "Bespoke"]
  },
  {
    title: "Modern Farmhouse",
    location: "Austin, TX",
    image: "https://images.unsplash.com/photo-1560184897-67f4a3f9a7fa?auto=format&fit=crop&q=80&w=1200",
    tags: ["Farmhouse", "Rustic"]
  }
];

const Portfolio: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div>
            <h2 className="text-4xl font-bold serif mb-4">Signature Collections</h2>
            <p className="text-neutral-500 max-w-xl">Explore our curated gallery of spaces designed to inspire balance, function, and unparalleled beauty.</p>
          </div>
          <div className="flex space-x-4">
            <button className="px-6 py-2 border border-neutral-200 rounded-full text-sm font-medium hover:bg-neutral-50 transition-all uppercase tracking-widest">Filter</button>
            <button className="px-6 py-2 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition-all uppercase tracking-widest">View All</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolios.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] mb-6 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-white border-b border-white py-1 uppercase tracking-widest text-xs font-bold">View Project</span>
                </div>
                <div className="absolute top-6 right-6 flex flex-wrap gap-2 justify-end">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-white/20 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1 serif">{item.title}</h3>
              <p className="text-neutral-400 text-sm flex items-center space-x-2">
                <i className="fas fa-map-marker-alt text-[10px]"></i>
                <span>{item.location}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
