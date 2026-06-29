import { motion } from 'motion/react';
import { Truck, ShieldCheck, Award, Headphones, TrendingUp, HelpCircle } from 'lucide-react';
import { FEATURES } from '../data';

export default function Features() {
  // Map icon strings to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Truck':
        return <Truck className="w-8 h-8 text-blue-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-blue-600" />;
      case 'Award':
        return <Award className="w-8 h-8 text-blue-600" />;
      case 'Headphones':
        return <Headphones className="w-8 h-8 text-blue-600" />;
      case 'TrendingUp':
        return <TrendingUp className="w-8 h-8 text-blue-600" />;
      default:
        return <HelpCircle className="w-8 h-8 text-blue-600" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-white text-slate-900 overflow-hidden relative border-b border-slate-200">
      {/* Dynamic backdrop accent lines */}
      <div className="absolute inset-0 opacity-40 pointer-events-none -z-1">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-100" />
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-slate-100" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4 text-left">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
              Operational Advantages
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-blue-950 tracking-tighter leading-none">
              Why Global Enterprises Choose <br />
              <span className="text-blue-700 underline decoration-blue-900 decoration-4">Apex Distribution Matrix</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl">
              We align ourselves with strict corporate quality metrics. Through advanced demand forecasting and rapid dispatch grids, we secure your inventory lines.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center space-x-3.5 shadow-sm">
              <div className="bg-blue-100 text-blue-900 p-2.5 rounded-lg">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  Logistics Performance
                </span>
                <span className="text-sm font-black text-blue-950">99.4% On-Time SLA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => {
            // Apply unique bento spacing spans for visual rhythm (Fortune 500 vibe)
            const isLarge = idx === 0 || idx === 3;
            return (
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                key={feature.id}
                className={`bg-white border border-slate-200 p-8 rounded-2xl text-left flex flex-col justify-between space-y-6 hover:shadow-xl transition-all duration-200 relative overflow-hidden group ${
                  isLarge ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Visual light accent on card */}
                <div className="absolute top-0 left-0 w-2 h-0 group-hover:h-full bg-blue-900 transition-all duration-300" />
                
                <div className="space-y-4">
                  {/* Icon Panel */}
                  <div className="bg-blue-50 text-blue-900 w-fit p-4 rounded-xl group-hover:scale-105 transition-transform duration-200">
                    {getIcon(feature.iconName)}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-black text-blue-950 group-hover:text-blue-700 transition-colors tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Micro Details */}
                <div className="pt-4 border-t border-slate-150 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <span>Enforced SLA Standard</span>
                  <span className="text-blue-900 group-hover:translate-x-1 transition-transform">
                    Verified &rarr;
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Small bottom action banner */}
        <div className="mt-16 bg-blue-950 text-white p-8 sm:p-10 rounded-2xl relative overflow-hidden text-left shadow-xl">
          <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Looking for customized volume supply brackets?
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed max-w-xl">
                We establish customized sourcing agreement plans with rolling Net credit lines (30, 60, 90 days) for accredited corporate supply chains.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-500 text-white font-black text-xs px-6 py-4 rounded-full transition-all shadow-md active:scale-95 text-center w-full sm:w-auto uppercase tracking-widest"
              >
                Consult Procurement Specialist
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
