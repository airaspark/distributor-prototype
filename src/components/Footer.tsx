import React, { useState } from 'react';
import { Globe, ArrowUp, Send, Check } from 'lucide-react';

interface FooterProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ currentTab, setCurrentTab }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 2000);
  };

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-950 text-slate-400 pt-20 pb-12 border-t border-blue-900 text-left relative z-10">
      
      {/* Scroll to Top Trigger */}
      <button
        onClick={scrollToTop}
        className="absolute top-0 right-1/2 transform -translate-y-1/2 translate-x-1/2 bg-blue-900 hover:bg-blue-800 text-white p-3 rounded-lg shadow-lg transition-transform hover:-translate-y-2/3 cursor-pointer"
        title="Scroll to Top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-blue-900 pb-16 mb-12">
          
          {/* Column 1: Brand & Desc */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="bg-blue-900 text-white p-1.5 rounded-sm">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tighter text-white">
                  APEX<span className="text-blue-400">GLOBAL</span>
                </span>
                <span className="block text-[8px] font-mono tracking-widest text-slate-500 uppercase">
                  Logistics & Distribution
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-blue-200/80 leading-relaxed max-w-sm">
              Securing enterprise logistics and authorized industrial distribution across 45+ countries. Over 25 years of ISO-accredited procurement excellence.
            </p>
            
            {/* Social Icons representation */}
            <div className="flex space-x-3.5 pt-2">
              {['LinkedIn', 'Twitter', 'YouTube', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-blue-900/50 hover:bg-blue-900 border border-blue-900 text-slate-300 hover:text-white flex items-center justify-center text-xs font-black transition-all"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-black text-slate-200 uppercase tracking-widest">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'About Our Legacy' },
                { id: 'products', label: 'Product Catalog' },
                { id: 'brands', label: 'Brands & Sectors' },
                { id: 'why-choose-us', label: 'Why Choose Us' },
                { id: 'testimonials', label: 'Client Feedback' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sourced categories */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black text-slate-200 uppercase tracking-widest">
              Supply Sectors
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors text-left">
                  Industrial Automation & IoT
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors text-left">
                  Hydraulics & Fluid Mechanics
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors text-left">
                  Electrical Infrastructure
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors text-left">
                  Counter-Flow Exchangers
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors text-left">
                  Custom Bulk Sourcing Agreements
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black text-slate-200 uppercase tracking-widest">
              Procurement Dispatch
            </h4>
            <p className="text-xs text-blue-200/80 leading-relaxed">
              Subscribe to receive active warehouse SKU restocking logs, OEM updates, and contract pricing catalogs.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="procurement@partner.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="block w-full px-4 py-3 border border-blue-900/60 rounded-lg bg-blue-950/80 text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-900 placeholder:text-blue-300/40 font-semibold"
                />
                <button
                  type="submit"
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-blue-400 hover:text-blue-300 transition-colors"
                  title="Subscribe"
                >
                  {subscribed ? <Check className="w-4 h-4 text-emerald-400 font-bold" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
              {subscribed && (
                <span className="block text-[10px] text-emerald-400 font-black uppercase tracking-widest animate-pulse text-left">
                  Subscribed! Welcome to Apex Sourcing Dispatch.
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Footer Base bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-slate-500 font-bold uppercase tracking-wider">
          
          {/* Regulatory / Copyright credits */}
          <div className="space-y-1 normal-case font-medium text-slate-400">
            <span className="block">
              &copy; {currentYear} Apex Global Logistics & Distribution. All rights reserved.
            </span>
            <span className="block text-[10px] text-slate-500 leading-relaxed">
              Disclaimer: Sourced brand names and associated logos are proprietary trademarks of their respective original equipment manufacturers. Distribution rights are governed under contract agreement codes.
            </span>
          </div>

          {/* Standard Footer Legal Links */}
          <div className="flex flex-wrap gap-4 sm:gap-6 shrink-0">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Sourcing Terms</a>
            <a href="#sitemap" className="hover:text-white transition-colors">Sitemap XML</a>
            <a href="#robots" className="hover:text-white transition-colors">robots.txt</a>
          </div>

        </div>

      </div>
    </footer>
  );
}
