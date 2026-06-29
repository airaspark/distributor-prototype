import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Building, Cpu, Activity, GraduationCap, Hammer, ExternalLink, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRANDS, INDUSTRIES } from '../data';
import { Industry } from '../types';

export default function Brands() {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry | null>(null);

  // Map icon name string to Lucide component
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShoppingBag':
        return <ShoppingBag className="w-6 h-6" />;
      case 'Building':
        return <Building className="w-6 h-6" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" />;
      case 'Activity':
        return <Activity className="w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      case 'Hammer':
        return <Hammer className="w-6 h-6" />;
      default:
        return <Building className="w-6 h-6" />;
    }
  };

  return (
    <section id="brands" className="py-24 bg-blue-950 text-white overflow-hidden relative">
      {/* Dynamic graphic backgrounds */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border-8 border-white" />
        <div className="absolute bottom-16 right-16 w-120 h-120 rounded-full border-4 border-dashed border-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= BRAND LOGO GRID ================= */}
        <div className="mb-24">
          <div className="text-left max-w-3xl mb-16 space-y-4">
            <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
              OEM Partnerships
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter leading-none">
              Authorized Distribution Agreements
            </h2>
            <p className="text-blue-200 text-sm sm:text-base leading-relaxed max-w-2xl">
              We maintain direct sourcing contracts with world leaders in commercial technology. No middle-men, no authenticity compromises.
            </p>
          </div>

          {/* Grid of partner brands - High contrast white cards with Bold Typography */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {BRANDS.map((brand) => (
              <div
                key={brand.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between h-44 text-left transition-all duration-300 group hover:border-blue-900 hover:shadow-xl cursor-default"
              >
                <div>
                  <span className="text-[9px] font-black tracking-widest text-blue-800 uppercase">
                    Partner Brand
                  </span>
                  <div className="text-base font-black tracking-tighter text-blue-950 group-hover:text-blue-900 mt-1 border-b border-slate-100 pb-2 mb-2">
                    {brand.name}
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal line-clamp-3">
                    {brand.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    Sourced Direct
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= INDUSTRIES SERVED ================= */}
        <div>
          <div className="text-left max-w-3xl mb-16 space-y-4">
            <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
              Global Applications
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter leading-none">
              Key Industries We Serve
            </h2>
            <p className="text-blue-200 text-sm sm:text-base leading-relaxed max-w-2xl">
              Our products are custom-configured to withstand extreme settings across multiple core infrastructure sectors. Click on an industry to inspect logistics solutions.
            </p>
          </div>

          {/* Grid of Industry Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((industry) => {
              const isSelected = selectedIndustry?.id === industry.id;
              return (
                <div
                  key={industry.id}
                  onClick={() => setSelectedIndustry(isSelected ? null : industry)}
                  className={`relative group h-80 rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 ${
                    isSelected
                      ? 'border-blue-400 shadow-xl shadow-blue-400/25 scale-[1.01]'
                      : 'border-white/10 hover:border-white/30 hover:shadow-lg'
                  }`}
                >
                  {/* Background Image with Overlay */}
                  <img
                    src={industry.imageUrl}
                    alt={industry.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/75 to-transparent" />

                  {/* Card Content Body */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between text-left">
                    {/* Top Icon Badge */}
                    <div className="bg-blue-600/30 backdrop-blur-md border border-blue-400/30 p-3 rounded-xl w-fit text-blue-300 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {getIcon(industry.iconName)}
                    </div>

                    {/* Bottom Title & Desc */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-black text-white tracking-tighter">
                        {industry.name}
                      </h3>
                      <p className="text-xs text-blue-100/80 leading-relaxed line-clamp-2">
                        {industry.description}
                      </p>
                      
                      <div className="flex items-center space-x-1.5 text-xs font-black uppercase tracking-wider text-blue-300 group-hover:text-white">
                        <span>{isSelected ? 'Minimize Panel' : 'View Sourcing Blueprint'}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive slide-down panel when an industry is selected - styled as high contrast light card */}
          <AnimatePresence>
            {selectedIndustry && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.25 }}
                className="mt-12 bg-white text-blue-950 border-4 border-blue-900 p-8 sm:p-10 rounded-2xl text-left shadow-2xl relative overflow-hidden"
              >
                {/* Subtle dot grid */}
                <div className="absolute inset-0 bg-dot-grid-dark opacity-10 pointer-events-none" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedIndustry(null)}
                  className="absolute top-4 right-4 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-900 border border-slate-300 hover:border-blue-900 px-3.5 py-1.5 rounded-sm bg-white transition-all cursor-pointer z-20"
                >
                  Close Panel
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
                      Logistics Strategy
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-blue-950 tracking-tighter leading-none">
                      Supply Chain Blueprint for <span className="text-blue-700 underline decoration-blue-900 decoration-2">{selectedIndustry.name}</span>
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
                      To meet the specific demands of the {selectedIndustry.name} sector, Apex operates dedicated routing guidelines. This includes certified batch-controlled holding areas, temperature-regulated handling units (for clinical/chemical supply chains), and 24/7 technical hotline access to ensure operations remain unhindered.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] font-black uppercase tracking-wider text-slate-500 pt-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-900" />
                        <span>Dedicated Warehouse Holding Matrix</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-900" />
                        <span>Pre-Dispatch Engineering Testing</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-900" />
                        <span>Custom Packing & Palletizing Options</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-900" />
                        <span>Full Regulatory Compliance Certificates</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-slate-50 border-2 border-slate-200 p-6 rounded-xl space-y-4 shadow-inner">
                    <h4 className="text-xs font-black text-blue-950 uppercase tracking-widest">
                      Inquire Sector Sourcing
                    </h4>
                    <p className="text-xs text-slate-500">
                      Connect with our engineering desk specializing in {selectedIndustry.name} supply rules.
                    </p>
                    <a
                      href="#contact"
                      onClick={() => {
                        const contactSec = document.getElementById('contact');
                        if (contactSec) {
                          contactSec.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="block text-center bg-blue-900 hover:bg-blue-800 text-white font-black text-xs py-3.5 rounded-lg transition-all uppercase tracking-widest shadow-md"
                    >
                      Connect Desk
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
