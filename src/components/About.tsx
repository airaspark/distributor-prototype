import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Target, Eye, Milestone, Shield, Award } from 'lucide-react';
import { TIMELINE } from '../data';

export default function About() {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');
  const [selectedMilestone, setSelectedMilestone] = useState(TIMELINE.length - 1);

  return (
    <section id="about" className="py-24 bg-white text-slate-900 overflow-hidden relative">
      {/* Decorative Blueprint Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-slate-50 rounded-bl-[100px] -z-1" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-50/50 rounded-tr-[100px] -z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
            Corporate Profile
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-blue-950 tracking-tighter leading-none">
            Distributing the Future of <br className="hidden sm:inline" />
            <span className="text-blue-700 underline decoration-blue-900 decoration-4">Enterprise Infrastructure</span>
          </h2>
          <p className="text-slate-500 leading-relaxed text-base sm:text-lg max-w-2xl">
            Since our founding, Apex has committed to matching high-caliber equipment manufacturers with critical end-user applications across major global industrial sectors.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Company Story & Tabbed Core Pillars */}
          <div className="lg:col-span-6 space-y-10">
            {/* Story */}
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-900 text-[9px] font-black uppercase tracking-[0.15em] rounded-sm">
                The Apex Legacy
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-blue-950 tracking-tighter leading-tight">
                An Authorized Partner you can trust implicitly.
              </h3>
              <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
                Our operations span beyond shipping logistics. Apex employs a fully staffed engineering office to consult on complex machinery specifications, customized electrical modular configurations, and strict safety audits. We bridge the critical gap between complex industrial product designs and real-world assembly environments.
              </p>
            </div>

            {/* Interactive Tabs for Mission & Vision */}
            <div className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-2xl space-y-6 shadow-sm">
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('mission')}
                  className={`flex-1 pb-4 text-center font-black text-xs tracking-widest uppercase border-b-2 transition-all duration-300 flex items-center justify-center space-x-2 ${
                    activeTab === 'mission'
                      ? 'border-blue-900 text-blue-900'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Target className="w-4 h-4" />
                  <span>Our Mission</span>
                </button>
                <button
                  onClick={() => setActiveTab('vision')}
                  className={`flex-1 pb-4 text-center font-black text-xs tracking-widest uppercase border-b-2 transition-all duration-300 flex items-center justify-center space-x-2 ${
                    activeTab === 'vision'
                      ? 'border-blue-900 text-blue-900'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>Our Vision</span>
                </button>
              </div>

              <div className="min-h-[140px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeTab === 'mission' ? (
                    <motion.div
                      key="mission"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4"
                    >
                      <h4 className="text-base font-black text-blue-950 uppercase tracking-wide">
                        Pioneering Secure, High-Velocity Supply Lines
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        To match exact technical specifications with flawless distribution speed, eliminating enterprise downtime and securing global engineering projects. We exist to make complex B2B sourcing completely seamless and safe.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="vision"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4"
                    >
                      <h4 className="text-base font-black text-blue-950 uppercase tracking-wide">
                        To be the Global Benchmark of Trusted Logistics
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        We envision an intelligent ecosystem where supply matches demand dynamically, reducing carbon waste, accelerating automation transitions, and building zero-leakage distribution paths across all major continents.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-4 grid grid-cols-2 gap-4 border-t border-slate-200 mt-4 text-[10px] font-black uppercase tracking-wider text-slate-500">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-blue-900" />
                    <span>ISO 9001 Approved</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-blue-900" />
                    <span>Manufacturer Direct</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Modern Interactive History Timeline */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-900 text-[9px] font-black uppercase tracking-[0.15em] rounded-sm">
              Historical Milestones
            </div>

            <div className="relative border-l-2 border-slate-200 pl-6 sm:pl-8 py-2 space-y-8">
              {TIMELINE.map((item, index) => {
                const isSelected = selectedMilestone === index;
                return (
                  <div
                    key={item.year}
                    className="relative cursor-pointer group"
                    onClick={() => setSelectedMilestone(index)}
                  >
                    {/* Bullet marker */}
                    <div
                      className={`absolute -left-[35px] sm:-left-[43px] w-6 h-6 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                        isSelected
                          ? 'bg-blue-900 border-white ring-4 ring-blue-100 scale-125'
                          : 'bg-white border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>

                    {/* Timeline Event Content */}
                    <div
                      className={`p-5 rounded-2xl border transition-all duration-300 ${
                        isSelected
                          ? 'bg-slate-50 border-slate-200 shadow-md'
                          : 'bg-white border-transparent hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm font-extrabold tracking-wide ${
                            isSelected ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'
                          }`}
                        >
                          {item.year}
                        </span>
                        {isSelected && (
                          <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                            Highlighted
                          </span>
                        )}
                      </div>
                      <h4
                        className={`text-base font-bold mt-1 transition-colors ${
                          isSelected ? 'text-slate-900 font-extrabold' : 'text-slate-700'
                        }`}
                      >
                        {item.title}
                      </h4>
                      
                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.p
                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                            animate={{ height: 'auto', opacity: 1, marginTop: 8 }}
                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-xs sm:text-sm text-slate-600 leading-relaxed overflow-hidden"
                          >
                            {item.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
