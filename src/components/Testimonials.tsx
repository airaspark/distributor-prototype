import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 border-b border-slate-200 overflow-hidden text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
            Client Case Reviews
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-blue-950 tracking-tighter leading-none">
            Trusted by Procurement Leaders
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl">
            Read direct audit reports and performance opinions from chief engineers and sourcing executives who depend on Apex for uninterrupted operations.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Decorative quote mark */}
          <div className="absolute -top-10 -left-6 sm:-left-12 text-blue-100 -z-1">
            <Quote className="w-24 h-24 transform -scale-x-100 opacity-60" />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 md:p-12 shadow-md relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left"
              >
                {/* Client Profile Image and Info */}
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden ring-4 ring-slate-100 shadow-sm">
                    <img
                      src={currentTestimonial.avatarUrl}
                      alt={currentTestimonial.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-xl font-black text-blue-950 tracking-tight leading-none">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-xs text-slate-500 font-bold">
                      {currentTestimonial.role}
                    </p>
                    <div className="inline-flex items-center space-x-1 text-[9px] text-blue-900 font-black bg-blue-100 px-2 py-0.5 rounded-sm uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-0.5 text-blue-900" />
                      <span>Verified Procurement Partner</span>
                    </div>
                  </div>
                </div>

                {/* Review Body */}
                <div className="md:col-span-8 space-y-4">
                  {/* Rating Stars */}
                  <div className="flex space-x-1 justify-center md:justify-start">
                    {Array.from({ length: currentTestimonial.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Company Name Badge */}
                  <div className="text-[10px] font-black tracking-widest text-blue-900 uppercase">
                    {currentTestimonial.company}
                  </div>

                  {/* Quote Paragraph */}
                  <blockquote className="text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed font-bold">
                    "{currentTestimonial.review}"
                  </blockquote>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-8 mt-8">
              {/* Index indicators */}
              <div className="flex space-x-2">
                {TESTIMONIALS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'w-6 bg-blue-900' : 'w-2 bg-slate-200'
                    }`}
                    title={`Slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Action arrow buttons */}
              <div className="flex space-x-2">
                <button
                  id="testimonial-prev-btn"
                  onClick={handlePrev}
                  className="p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                  title="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  id="testimonial-next-btn"
                  onClick={handleNext}
                  className="p-2.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white transition-colors cursor-pointer"
                  title="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
