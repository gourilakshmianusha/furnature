
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          
          {/* Left Side: Contact Info */}
          <div>
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block mb-4">Get in Touch</span>
            <h1 className="text-5xl font-bold serif mb-8">Begin Your Design <br/><span className="italic font-light">Journey</span></h1>
            
            <p className="text-neutral-500 mb-12 text-lg leading-relaxed">
              Whether you have a specific vision or need creative guidance, our team is ready to assist in manifesting your perfect environment.
            </p>

            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center border border-neutral-100 shrink-0">
                  <i className="fas fa-map-marker-alt text-neutral-900"></i>
                </div>
                <div>
                  <h4 className="font-bold serif text-lg mb-1">Parisian Atelier</h4>
                  <p className="text-neutral-500 text-sm">18 Avenue Montaigne, 75008 Paris, France</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center border border-neutral-100 shrink-0">
                  <i className="fas fa-phone-alt text-neutral-900"></i>
                </div>
                <div>
                  <h4 className="font-bold serif text-lg mb-1">Direct Line</h4>
                  <p className="text-neutral-500 text-sm">+33 (0)1 45 67 89 00</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center border border-neutral-100 shrink-0">
                  <i className="fas fa-envelope text-neutral-900"></i>
                </div>
                <div>
                  <h4 className="font-bold serif text-lg mb-1">Inquiries</h4>
                  <p className="text-neutral-500 text-sm">concierge@vivreinteriors.com</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-neutral-100">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6">Connect with us</h4>
              <div className="flex space-x-4">
                {['instagram', 'pinterest', 'linkedin', 'houzz'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 border border-neutral-200 rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-900 hover:border-neutral-900 transition-all shadow-sm bg-white">
                    <i className={`fa-brands fa-${social} text-base`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-neutral-50 p-8 md:p-12 rounded-[3rem] shadow-xl border border-neutral-100">
            {submitted ? (
              <div className="text-center py-24 space-y-6">
                <div className="w-20 h-20 bg-neutral-900 text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                  <i className="fas fa-check text-3xl animate-bounce"></i>
                </div>
                <h3 className="text-3xl serif font-bold">Inquiry Received</h3>
                <p className="text-neutral-500">Our concierge will contact you within 24 hours to schedule a private viewing.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold uppercase tracking-widest text-neutral-900 border-b-2 border-neutral-900 pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-2">Full Name</label>
                    <input type="text" required className="w-full bg-white border-none px-6 py-4 rounded-2xl text-sm focus:ring-2 focus:ring-neutral-900 outline-none transition-all shadow-sm" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-2">Email Address</label>
                    <input type="email" required className="w-full bg-white border-none px-6 py-4 rounded-2xl text-sm focus:ring-2 focus:ring-neutral-900 outline-none transition-all shadow-sm" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-2">Project Type</label>
                  <select className="w-full bg-white border-none px-6 py-4 rounded-2xl text-sm focus:ring-2 focus:ring-neutral-900 outline-none transition-all shadow-sm appearance-none">
                    <option>Residential Design</option>
                    <option>Commercial Design</option>
                    <option>Full Renovation</option>
                    <option>Furniture Curation</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 ml-2">Your Vision</label>
                  <textarea rows={5} required className="w-full bg-white border-none px-6 py-4 rounded-2xl text-sm focus:ring-2 focus:ring-neutral-900 outline-none transition-all shadow-sm resize-none" placeholder="Tell us about your space and ambitions..."></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-neutral-900 text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-neutral-800 transition-all shadow-xl flex items-center justify-center space-x-3 group"
                >
                  <span>Transmit Inquiry</span>
                  <i className="fas fa-paper-plane text-xs group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform"></i>
                </button>

                <p className="text-[10px] text-neutral-400 text-center uppercase tracking-widest">
                  Secure & Confidential Transmission
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
