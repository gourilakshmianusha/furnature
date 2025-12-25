
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
            alt="Interior Design Studio" 
            className="w-full h-full object-cover grayscale brightness-50"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-white">
          <span className="text-xs font-bold uppercase tracking-widest block mb-4 opacity-70">The Art of Pure Interiority</span>
          <h1 className="text-5xl md:text-7xl font-bold serif mb-6">Mastering the <br/><span className="italic font-light">Indoor Space</span></h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl serif font-bold">Our Heritage</h2>
            <p className="text-neutral-500 leading-relaxed">
              Founded in 2012, Vivre Interiors began with a singular obsession: the interior environment. We believe that true luxury is found within the walls of a home, away from the exterior world.
            </p>
            <p className="text-neutral-500 leading-relaxed">
              By specializing exclusively in interior works, we have mastered the nuances of light, shadow, and texture that other general firms often overlook. We do not do gardens; we do not do facades. We do the spaces you actually live in.
            </p>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl serif font-bold">The Interior Vision</h2>
            <p className="text-neutral-500 leading-relaxed">
              Our vision is to create sanctuaries that reflect the soul of their inhabitants. We focus on spatial efficiency, material luxury, and the emotional resonance of indoor living.
            </p>
            <div className="pt-8 border-t border-neutral-100 flex items-center space-x-4">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" className="w-16 h-16 rounded-full object-cover" alt="Founder" />
              <div>
                <p className="font-bold serif">Elena Vance</p>
                <p className="text-xs text-neutral-400 uppercase tracking-widest">Founder & Creative Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-neutral-50 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold serif mb-4">Interior Specialists</h2>
            <p className="text-neutral-500">A collective of indoor architects, furniture curators, and color scientists.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { name: "Marcus Thorne", role: "Lead Interior Architect", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
              { name: "Sofia Rossi", role: "Indoor Textile Specialist", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
              { name: "Kenji Sato", role: "Interior AI Lead", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-6 shadow-lg">
                  <img src={member.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={member.name} />
                </div>
                <h3 className="text-xl font-bold serif">{member.name}</h3>
                <p className="text-xs text-neutral-400 uppercase tracking-widest mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
