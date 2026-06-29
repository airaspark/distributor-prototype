import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Send, CheckCircle2, MessageSquare, ExternalLink, Globe } from 'lucide-react';

const LOGISTICS_NODES = [
  {
    city: 'Chicago, USA (HQ)',
    address: '100 Apex Boulevard, Suite 500, Chicago, IL 60601',
    phone: '+1 (312) 555-0190',
    email: 'chicago.desk@apex-global-dist.com',
    coordinates: 'Lat: 41.8781° N, Lon: 87.6298° W'
  },
  {
    city: 'Frankfurt, Germany',
    address: 'Kaiserstraße 12, Terminal-Hub 4, 60311 Frankfurt',
    phone: '+49 (69) 555-8930',
    email: 'frankfurt.desk@apex-global-dist.com',
    coordinates: 'Lat: 50.1109° N, Lon: 8.6821° E'
  },
  {
    city: 'Singapore',
    address: '8 Marina Boulevard, Tower 1, Singapore 018981',
    phone: '+65 6555-7280',
    email: 'singapore.desk@apex-global-dist.com',
    coordinates: 'Lat: 1.3521° N, Lon: 103.8198° E'
  }
];

export default function Contact() {
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    sourcingSector: 'Automation & IoT',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState<string | null>(null);

  const activeNode = LOGISTICS_NODES[activeNodeIdx];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName || !formState.email || !formState.message) {
      alert('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate real high-speed B2B CRM submission
    setTimeout(() => {
      setIsSubmitting(false);
      const ticketId = `APX-TKT-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmissionReceipt(ticketId);
    }, 1500);
  };

  const resetForm = () => {
    setFormState({
      fullName: '',
      email: '',
      company: '',
      phone: '',
      sourcingSector: 'Automation & IoT',
      message: ''
    });
    setSubmissionReceipt(null);
  };

  // WhatsApp quick route builder
  const whatsappUrl = `https://wa.me/13125550190?text=Hello%20Apex%20Global%20Distribution!%20We%2527re%20interested%20in%20procurement%20solutions.`;

  return (
    <section id="contact" className="py-24 bg-blue-950 text-white relative overflow-hidden">
      {/* Visual background lines representing distribution connections */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-1" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl -z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
            Global Coordination Hub
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter leading-none">
            Initiate Sourcing Consultation
          </h2>
          <p className="text-blue-200 text-sm sm:text-base leading-relaxed max-w-xl">
            Our expert procurement desks operate continuously across three global time zones. Get connected with a dedicated field engineer.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Coordinates, Node Selector & Map Mockup */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 text-left">
              <h3 className="text-2xl font-black tracking-tighter text-white">
                Apex Global Operations Coordinates
              </h3>
              <p className="text-xs sm:text-sm text-blue-200 leading-relaxed">
                Select our regional dispatch hub coordinates to locate localized contacts, addresses, and geographic routing parameters.
              </p>
            </div>

            {/* Node Selector Buttons */}
            <div className="flex bg-blue-950/80 p-1 rounded-lg border border-blue-900/60">
              {LOGISTICS_NODES.map((node, idx) => (
                <button
                  key={node.city}
                  onClick={() => setActiveNodeIdx(idx)}
                  className={`flex-1 py-2 text-xs font-black uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                    activeNodeIdx === idx ? 'bg-blue-900 text-white shadow-md' : 'text-blue-300 hover:text-white'
                  }`}
                >
                  {node.city.split(',')[0]}
                </button>
              ))}
            </div>

            {/* Node detail display card - High contrast White background block */}
            <div className="bg-white text-blue-950 border border-slate-200 p-6 rounded-xl space-y-4 text-left shadow-lg">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-900 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-wider">Physical Terminal</h4>
                  <p className="text-sm font-bold text-slate-800 mt-1">{activeNode.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-blue-900 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-wider">Direct Hotline</h4>
                  <a href={`tel:${activeNode.phone}`} className="text-sm font-black text-blue-950 mt-1 hover:text-blue-700 transition-colors block">
                    {activeNode.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-900 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-wider">Enterprise Mail Desk</h4>
                  <a href={`mailto:${activeNode.email}`} className="text-sm font-black text-blue-950 mt-1 hover:text-blue-700 transition-colors block">
                    {activeNode.email}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] font-mono text-slate-400">
                <span>GPS: {activeNode.coordinates}</span>
                <span className="text-blue-900 uppercase font-black flex items-center space-x-1">
                  <span>Online Status</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-1" />
                </span>
              </div>
            </div>

            {/* Map Mockup representation - High contrast White box */}
            <div className="bg-white text-blue-950 border border-slate-200 rounded-2xl p-5 overflow-hidden shadow-lg flex flex-col relative h-56 justify-between text-left">
              {/* Abstract geographical mesh illustration */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-900 rounded-full" />
                <div className="absolute top-1/2 left-1/2 w-48 h-48 border border-dashed border-blue-800 rounded-full" />
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-blue-100 border border-blue-200 text-blue-900 text-[9px] font-black px-3 py-1 rounded-sm uppercase tracking-widest flex items-center space-x-1">
                  <Globe className="w-3 h-3" />
                  <span>Interactive Map Matrix</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400">ZOOM: 12x</span>
              </div>

              <div className="relative z-10 space-y-1">
                <span className="block text-[10px] font-black text-blue-800 uppercase tracking-widest">
                  Active Dispatch Hub Location
                </span>
                <span className="block text-2xl font-black tracking-tighter text-blue-950 leading-none">
                  {activeNode.city}
                </span>
                <span className="block text-xs text-slate-500">
                  Secured B2B shipping transit coordinates lock.
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400">Google Map Satellite Link</span>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 text-xs text-blue-900 font-black hover:underline uppercase tracking-wider"
                >
                  <span>Launch External Map</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* WhatsApp Quick Message Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs py-4 rounded-lg shadow-md uppercase tracking-widest transition-all cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
              <span>Message Sourcing Desk via WhatsApp</span>
            </a>
          </div>

          {/* Column 2: Inquiry Contact Form / Success Panel */}
          <div className="lg:col-span-7">
            <div className="bg-white text-blue-950 border-4 border-blue-900 p-8 sm:p-10 rounded-2xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-[100px]" />
              
              <AnimatePresence mode="wait">
                {!submissionReceipt ? (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div>
                      <h3 className="text-2xl font-black text-blue-950 tracking-tighter leading-none">
                        Partnership Inquiry Desk
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                        Complete our validated procurement inquiry form. This submits details directly to our CRM for assignment to an engineer.
                      </p>
                    </div>

                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Full Name */}
                        <div className="space-y-1.5">
                          <label className="block text-xs font-black text-blue-900 uppercase tracking-widest">
                            Full Name <span className="text-rose-600">*</span>
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={formState.fullName}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            className="block w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-blue-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all placeholder:text-slate-400 font-semibold"
                          />
                        </div>

                        {/* Corporate Email */}
                        <div className="space-y-1.5">
                          <label className="block text-xs font-black text-blue-900 uppercase tracking-widest">
                            Corporate Email <span className="text-rose-600">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formState.email}
                            onChange={handleInputChange}
                            placeholder="j.doe@company.com"
                            className="block w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-blue-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all placeholder:text-slate-400 font-semibold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Company Name */}
                        <div className="space-y-1.5">
                          <label className="block text-xs font-black text-blue-900 uppercase tracking-widest">
                            Company Name
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formState.company}
                            onChange={handleInputChange}
                            placeholder="Enterprise Solutions Ltd"
                            className="block w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-blue-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all placeholder:text-slate-400 font-semibold"
                          />
                        </div>

                        {/* Phone Number */}
                        <div className="space-y-1.5">
                          <label className="block text-xs font-black text-blue-900 uppercase tracking-widest">
                            Phone Number
                          </label>
                          <input
                            type="text"
                            name="phone"
                            value={formState.phone}
                            onChange={handleInputChange}
                            placeholder="+1 (555) 000-0000"
                            className="block w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-blue-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all placeholder:text-slate-400 font-semibold"
                          />
                        </div>
                      </div>

                      {/* Sourcing Category selector */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-black text-blue-900 uppercase tracking-widest">
                          Primary Sourcing Sector
                        </label>
                        <select
                          name="sourcingSector"
                          value={formState.sourcingSector}
                          onChange={handleInputChange}
                          className="block w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-blue-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all font-semibold"
                        >
                          <option value="Automation & IoT">Automation & IoT</option>
                          <option value="Hydraulics & Pneumatics">Hydraulics & Pneumatics</option>
                          <option value="Electrical & Power Systems">Electrical & Power Systems</option>
                          <option value="Industrial Hardware">Industrial Hardware</option>
                          <option value="Bulk Customized Supply">Bulk Customized Sourcing / Other</option>
                        </select>
                      </div>

                      {/* Detailed Inquiry message */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-black text-blue-900 uppercase tracking-widest">
                          Detailed Sourcing Inquiry <span className="text-rose-600">*</span>
                        </label>
                        <textarea
                          name="message"
                          required
                          rows={4}
                          value={formState.message}
                          onChange={handleInputChange}
                          placeholder="Outline specific SKU numbers, required lot volumes, or scheduling deadlines you want coordinated..."
                          className="block w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-blue-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all placeholder:text-slate-400 resize-none font-semibold"
                        />
                      </div>

                      {/* Submit action button */}
                      <button
                        id="contact-form-submit-btn"
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white font-black text-xs py-4 rounded-lg transition-all uppercase tracking-widest shadow-md cursor-pointer disabled:bg-slate-300"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            <span>Processing CRM Submission...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-white" />
                            <span>Submit Sourcing Blueprint</span>
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-receipt"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8 space-y-6 text-left"
                  >
                    <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto ring-8 ring-emerald-100">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>

                    <div className="space-y-2 text-center">
                      <h3 className="text-2xl font-black text-blue-950 tracking-tighter leading-none">
                        Inquiry Received Successfully
                      </h3>
                      <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                        Your partnership proposal has been captured by the Apex Global ticketing queue. An accredited engineering representative will respond within 2 hours.
                      </p>
                    </div>

                    {/* Receipt Block */}
                    <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-6 text-left max-w-md mx-auto space-y-3 font-mono text-xs text-slate-600 shadow-inner">
                      <div className="flex justify-between border-b border-slate-200 pb-2 mb-2 font-black text-blue-900 uppercase">
                        <span>Apex CRM Receipt Ticket</span>
                        <span className="text-blue-900">{submissionReceipt}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sourcing Partner:</span>
                        <span className="font-bold text-slate-900">{formState.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Company Name:</span>
                        <span className="font-bold text-slate-900">{formState.company || 'Private Sourcing'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sector Sourced:</span>
                        <span className="font-bold text-blue-900">{formState.sourcingSector}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-slate-200">
                        <span>SLA Priority Queue:</span>
                        <span className="text-emerald-600 font-bold">Standard 2-Hour SLA</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <button
                        onClick={resetForm}
                        className="text-xs font-black text-blue-900 hover:underline uppercase tracking-wider cursor-pointer"
                      >
                        Submit another inquiry form
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
