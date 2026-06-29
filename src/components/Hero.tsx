import { motion } from 'motion/react';
import { ArrowRight, Shield, Award, CheckCircle, Globe, Building2, HeartPulse, ShoppingCart, Hammer } from 'lucide-react';

interface HeroProps {
  onExploreProducts: () => void;
  onContactClick: () => void;
}

export default function Hero({ onExploreProducts, onContactClick }: HeroProps) {
  // Container animation configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  return (
    <section
      id="home"
      className="relative bg-slate-50 pt-28 pb-0 overflow-hidden"
    >
      {/* Upper main layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch border-x border-t border-slate-200 bg-white"
        >
          {/* Hero Left Content Column */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center gap-6 border-b lg:border-b-0 lg:border-r border-slate-200">
            {/* Tag Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm self-start"
            >
              Global Distribution Leader
            </motion.div>

            {/* Precision Headline */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-blue-950 leading-[0.95] tracking-tighter">
                Precision <br />
                <span className="text-blue-700">Logistics</span> <br />
                for the Modern Enterprise.
              </h1>
              <p className="text-slate-500 text-base sm:text-lg max-w-md leading-relaxed mt-4">
                Connecting world-class manufacturers with the markets that need them most. Scale your supply chain with our Tier-1 distribution network.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mt-4">
              <button
                id="hero-cta-products"
                onClick={onExploreProducts}
                className="bg-blue-900 text-white px-8 py-4 rounded-lg font-bold shadow-xl shadow-blue-900/10 flex items-center justify-center gap-2 cursor-pointer hover:bg-blue-800 transition-all active:scale-95 text-sm uppercase tracking-wider"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="hero-cta-quote"
                onClick={onContactClick}
                className="bg-white border border-slate-300 text-slate-700 px-8 py-4 rounded-lg font-bold hover:bg-slate-50 transition-all cursor-pointer text-sm uppercase tracking-wider text-center"
              >
                Request Quote
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="pt-6 grid grid-cols-3 gap-2 border-t border-slate-100"
            >
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-blue-900 flex-shrink-0" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ISO 9001</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Shield className="w-4 h-4 text-blue-900 flex-shrink-0" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Full Warranty</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Globe className="w-4 h-4 text-blue-900 flex-shrink-0" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Global Reach</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-6 relative bg-blue-950 flex flex-col p-8 sm:p-12 justify-center overflow-hidden">
            {/* Subtle Dot Grid Background */}
            <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {/* Industry Bento Cards */}
              <div className="bg-white/10 backdrop-blur-md p-6 border border-white/10 rounded-2xl flex flex-col justify-between hover:bg-white/15 transition-all">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 mb-6">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-black text-lg">Manufacturing</h4>
                  <p className="text-blue-200 text-xs mt-2 leading-relaxed">Industrial-grade supply lines across 4 continents.</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl flex flex-col justify-between shadow-2xl hover:translate-y-[-2px] transition-all">
                <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center text-rose-600 mb-6">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-blue-950 font-black text-lg">Healthcare</h4>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">ISO-certified cold chain and clinical equipment.</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl flex flex-col justify-between shadow-2xl hover:translate-y-[-2px] transition-all">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600 mb-6">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-blue-950 font-black text-lg">Retail & Tech</h4>
                  <p className="text-slate-500 text-xs mt-2 leading-relaxed">Omni-channel fulfillment for top tier retail markets.</p>
                </div>
              </div>

              <div className="bg-blue-600 p-6 rounded-2xl flex flex-col justify-between shadow-2xl hover:bg-blue-500 transition-all text-white">
                <div className="w-10 h-10 bg-blue-400/30 rounded-lg flex items-center justify-center text-blue-100 mb-6">
                  <Hammer className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-black text-lg">Infrastructure</h4>
                  <p className="text-blue-100 text-xs mt-2 leading-relaxed">End-to-end heavy equipment and raw materials supply.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white border-x border-b border-slate-200 grid grid-cols-2 md:grid-cols-5 items-stretch">
          <div className="border-r border-b md:border-b-0 border-slate-100 p-6 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-black text-blue-900">25+</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Years Excellence</span>
          </div>
          <div className="border-r border-b md:border-b-0 border-slate-100 p-6 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-black text-blue-900">1.5k+</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Product Lines</span>
          </div>
          <div className="border-r border-slate-100 p-6 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-black text-blue-900">120+</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Global Brands</span>
          </div>
          <div className="border-r border-slate-100 p-6 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-black text-blue-900">12k+</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Happy Clients</span>
          </div>
          <div className="col-span-2 md:col-span-1 bg-blue-950 text-white p-6 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-black text-blue-400">99.9%</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200 mt-1">Fulfillment Rate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
