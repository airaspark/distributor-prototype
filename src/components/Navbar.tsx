import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Globe } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onContactClick: () => void;
}

export default function Navbar({ currentTab, setCurrentTab, onContactClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products' },
    { id: 'brands', label: 'Brands & Industries' },
    { id: 'why-choose-us', label: 'Why Choose Us' },
    { id: 'testimonials', label: 'Testimonials' },
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setIsMobileMenuOpen(false);
    
    // Smooth scroll to the section
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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

  return (
    <>
      <nav
        id="app-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200 py-3'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo in Bold Typography style */}
            <div 
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => handleNavClick('home')}
            >
              <div className="w-8 h-8 bg-blue-900 rounded-sm flex items-center justify-center shadow-md group-hover:bg-blue-800 transition-colors">
                <div className="w-4 h-4 border-2 border-white rotate-45"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black tracking-tighter text-blue-950 leading-none">
                  APEX <span className="font-light text-slate-500 underline decoration-blue-900 decoration-2">GLOBAL</span>
                </span>
                <span className="text-[8px] font-bold tracking-[0.25em] text-slate-400 uppercase mt-0.5">
                  Distribution Leader
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-widest transition-colors duration-200 ${
                      isActive ? 'text-blue-900 font-black' : 'text-slate-600 hover:text-blue-900'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-blue-900"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-5">
              <a
                href="tel:+18005552739"
                className="flex items-center space-x-2 text-slate-600 hover:text-blue-900 font-bold text-xs uppercase tracking-wider transition-colors duration-200"
              >
                <Phone className="w-3.5 h-3.5 text-blue-900" />
                <span>+1 (800) 555-APEX</span>
              </a>
              <button
                id="navbar-cta-contact"
                onClick={onContactClick}
                className="bg-blue-900 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-md shadow-blue-900/10 hover:bg-blue-800 transition-all duration-200 cursor-pointer active:scale-95"
              >
                Get Custom Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-3">
              <a
                href="tel:+18005552739"
                className="p-2 text-slate-600 hover:text-blue-900 transition-colors"
                title="Call Now"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-600 hover:text-blue-900 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Flyout Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="lg:hidden bg-white border-t border-slate-200 overflow-hidden shadow-inner"
            >
              <div className="px-4 pt-3 pb-6 space-y-2">
                {navItems.map((item) => {
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`block w-full text-left px-4 py-3 rounded-lg text-xs font-extrabold uppercase tracking-widest transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-900 border-l-4 border-blue-900'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-blue-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-center space-x-2 px-4 py-2 text-slate-500">
                    <Phone className="w-4 h-4 text-blue-900" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700">+1 (800) 555-APEX</span>
                  </div>
                  <button
                    id="mobile-menu-cta-contact"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onContactClick();
                    }}
                    className="block w-full bg-blue-900 hover:bg-blue-800 text-white text-center py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-md transition-all"
                  >
                    Contact Partner Support
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
