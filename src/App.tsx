import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Brands from './components/Brands';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');

  // Interactive helper to trigger focus navigation
  const scrollToSection = (id: string) => {
    setCurrentTab(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // sticky navbar offset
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

  // Scroll spy to update active navbar state as user scrolls naturally
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['home', 'about', 'products', 'brands', 'why-choose-us', 'testimonials'];
      const scrollPosition = window.scrollY + 200; // threshold parameter

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setCurrentTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-blue-600 selection:text-white font-sans">
      
      {/* Premium Sticky Navbar Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onContactClick={() => scrollToSection('contact')}
      />

      {/* Main Structural Container */}
      <main className="relative">
        {/* Hero Banner Section with Active Stats */}
        <Hero
          onExploreProducts={() => scrollToSection('products')}
          onContactClick={() => scrollToSection('contact')}
        />

        {/* Story, Vision, Mission, and Milestones */}
        <About />

        {/* Live Filterable B2B Products Catalog with spec toggles and document compiler */}
        <Products />

        {/* Authorized Brands display and Sector Sourcing matrices */}
        <Brands />

        {/* Bento Advantages grid (Why Choose Us) */}
        <Features />

        {/* Client feedback slider testimonials */}
        <Testimonials />

        {/* Active Sourcing Inquiry Form, WhatsApp quick messaging links, and Map mockup */}
        <Contact />
      </main>

      {/* Multi-column corporate footer with Newsletter dispatch signup */}
      <Footer
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />
    </div>
  );
}
