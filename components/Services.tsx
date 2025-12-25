
import React from 'react';

const Services: React.FC = () => {
  const serviceList = [
    {
      title: "AI Interior Concepting",
      description: "Harness our proprietary neural networks to visualize your indoor space in photorealistic detail before construction begins.",
      icon: "fa-brain"
    },
    {
      title: "Indoor Spatial Planning",
      description: "Optimizing flow and functionality for any room using advanced architectural principles and interior intuition.",
      icon: "fa-drafting-compass"
    },
    {
      title: "Bespoke Furnishing",
      description: "Global sourcing of rare antiques, artisan-made furniture, and custom textiles tailored to your interior palette.",
      icon: "fa-couch"
    },
    {
      title: "Atmospheric Lighting",
      description: "Sophisticated indoor lighting designs that transform the mood of your living environment throughout the day.",
      icon: "fa-lightbulb"
    },
    {
      title: "Interior Stewardship",
      description: "End-to-end management of your interior renovation or fit-out, ensuring every detail meets our standards.",
      icon: "fa-gem"
    },
    {
      title: "Living Room curation",
      description: "Specialized focus on high-traffic indoor areas, from kitchens to master bedrooms and private galleries.",
      icon: "fa-house-user"
    }
  ];

  return (
    <div className="bg-white">
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block mb-4">Our Interior Expertise</span>
          <h1 className="text-5xl font-bold serif mb-6">Exclusively Curated <br/><span className="italic font-light">Interior Services</span></h1>
          <p className="text-neutral-500 max-w-2xl mx-auto leading-relaxed">
            Vivre focuses strictly on the art of the interior. We do not handle exterior architecture or landscaping, allowing us to master the intimacy of your private living spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {serviceList.map((service, idx) => (
            <div key={idx} className="p-10 border border-neutral-100 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group bg-neutral-50/30">
              <div className="w-16 h-16 bg-neutral-900 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-xl">
                <i className={`fas ${service.icon} text-xl`}></i>
              </div>
              <h3 className="text-2xl font-bold serif mb-4">{service.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed mb-6">{service.description}</p>
              <button className="text-xs font-bold uppercase tracking-widest flex items-center space-x-2 group-hover:text-neutral-900 transition-colors">
                <span>Learn More</span>
                <i className="fas fa-arrow-right text-[10px]"></i>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral-900 py-24 px-6 md:px-12 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold serif mb-8 leading-tight">Mastering Pure <br/>Interior Design</h2>
            <p className="text-neutral-400 mb-10 text-lg font-light leading-relaxed">
              Our firm is dedicated to the interior environment. By excluding exterior works, we maintain a singular focus on the textures, acoustics, and emotions of indoor living.
            </p>
            <ul className="space-y-4 mb-10">
              {['Private Interior Residences', 'Hotel Suite Fit-outs', 'Boutique Office Interiors', 'Yacht Cabin Design'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-sm">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="bg-white text-neutral-900 px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-neutral-200 transition-all">Request Interior Brief</button>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="aspect-square bg-white/5 rounded-full absolute -top-10 -right-10 blur-3xl animate-pulse"></div>
             <img src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1000" className="rounded-3xl shadow-2xl relative z-10" alt="Interior Consultation" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
