import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Download, Check, ShieldAlert, Cpu, Filter, Zap, ToggleLeft } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product } from '../types';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSpecCardId, setActiveSpecCardId] = useState<Record<string, 'features' | 'specs'>>({});

  // Dynamic list of unique categories
  const categories = useMemo(() => {
    const list = new Set(PRODUCTS.map((p) => p.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filtered product listing
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.features.some((f) => f.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Real brochure download compiler
  const handleDownloadBrochure = (product: Product) => {
    const title = `====================================================\n`;
    const header = `         APEX GLOBAL DISTRIBUTION SPECIFICATIONS SHEET\n`;
    const spacer = `====================================================\n\n`;
    
    let content = `${title}${header}${spacer}`;
    content += `PRODUCT NAME : ${product.name}\n`;
    content += `SKU / SERIAL : ${product.sku}\n`;
    content += `CATEGORY     : ${product.category}\n`;
    content += `STATUS       : AUTHORIZED DISTRIBUTION / WARRANTY ENFORCED\n\n`;
    content += `DESCRIPTION:\n${product.description}\n\n`;
    
    content += `KEY ENGINEERING FEATURES:\n`;
    product.features.forEach((feat, index) => {
      content += ` - [${index + 1}] ${feat}\n`;
    });
    content += `\nTECHNICAL SPECIFICATIONS:\n`;
    Object.entries(product.specs).forEach(([key, val]) => {
      content += ` - ${key.padEnd(20)}: ${val}\n`;
    });
    
    content += `\n\n====================================================\n`;
    content += `FOR ORDERS OR SYSTEM INTEGRATION CONSULTATION:\n`;
    content += `CALL SUPPORT : +1 (800) 555-APEX\n`;
    content += `EMAIL DESK   : sales@apex-global-dist.com\n`;
    content += `====================================================\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `APEX-BROCHURE-${product.sku}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleCardView = (productId: string, view: 'features' | 'specs') => {
    setActiveSpecCardId((prev) => ({
      ...prev,
      [productId]: view,
    }));
  };

  return (
    <section id="products" className="py-24 bg-slate-50 text-slate-900 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm">
              Corporate Inventory
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-blue-950 tracking-tighter leading-none">
              Premium Engineered Catalog
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We warehouse and ship premium parts certified directly by global OEMs. Search our database by SKU, category, or technical features.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="bg-blue-950 text-white p-4 rounded-xl flex items-center space-x-4 border border-blue-900 shadow-lg shadow-blue-900/15">
            <div className="bg-blue-600 p-2.5 rounded-lg">
              <Zap className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="block text-[9px] font-black text-blue-200 uppercase tracking-[0.2em]">
                Active SKU Coverage
              </span>
              <span className="text-sm sm:text-base font-black">100% In-Stock Certified</span>
            </div>
          </div>
        </div>

        {/* Search & Category Filter Dashboard */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-6 mb-12">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Live Search Bar */}
            <div className="relative w-full lg:max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Search products by title, feature, or SKU (e.g. IoT, AC)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all placeholder:text-slate-400 font-semibold"
              />
            </div>

            {/* Filter Legend */}
            <div className="flex items-center space-x-2 text-[10px] font-black text-blue-950 uppercase tracking-[0.2em]">
              <Filter className="w-4 h-4 text-blue-900" />
              <span>Category Filter Matrix</span>
            </div>
          </div>

          {/* Horizontal scrollable categories */}
          <div className="flex overflow-x-auto pb-2 scrollbar-none gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 rounded-sm text-xs font-black uppercase tracking-widest transition-all shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-blue-900 text-white border-blue-950 shadow-md shadow-blue-900/10'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => {
                const view = activeSpecCardId[product.id] || 'features';
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={product.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md flex flex-col group hover:shadow-xl transition-all duration-300"
                  >
                    {/* Product Image Panel */}
                    <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                      
                      {/* SKU and Category badges */}
                      <span className="absolute top-4 left-4 bg-blue-950 text-white text-[10px] font-mono font-black px-2.5 py-1 rounded-sm tracking-wider">
                        {product.sku}
                      </span>
                      <span className="absolute top-4 right-4 bg-blue-600 text-white text-[10px] font-black px-2.5 py-1 rounded-sm uppercase tracking-wider">
                        {product.category}
                      </span>
                    </div>

                    {/* Card Content body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                      <div className="space-y-3">
                        <h3 className="text-xl font-black text-blue-950 tracking-tighter leading-tight group-hover:text-blue-700 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed min-h-[48px]">
                          {product.description}
                        </p>

                        {/* Interactive toggle tabs inside card */}
                        <div className="flex bg-slate-100 p-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
                          <button
                            onClick={() => toggleCardView(product.id, 'features')}
                            className={`flex-1 py-1.5 text-center rounded-md transition-all cursor-pointer ${
                              view === 'features' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            Features
                          </button>
                          <button
                            onClick={() => toggleCardView(product.id, 'specs')}
                            className={`flex-1 py-1.5 text-center rounded-md transition-all cursor-pointer ${
                              view === 'specs' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                            }`}
                          >
                            Tech Specs
                          </button>
                        </div>

                        {/* Content Area */}
                        <div className="min-h-[120px] bg-slate-50/50 p-4 rounded-xl border border-slate-150">
                          {view === 'features' ? (
                            <ul className="space-y-2">
                              {product.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start text-xs text-slate-600">
                                  <Check className="w-4 h-4 text-blue-900 mr-2 shrink-0 mt-0.5" />
                                  <span className="font-medium">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="space-y-2.5">
                              {Object.entries(product.specs).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between text-xs border-b border-slate-100 pb-1.5 last:border-0 last:pb-0">
                                  <span className="font-bold text-slate-500">{key}</span>
                                  <span className="text-slate-800 font-semibold text-right">{value}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Download brochure button */}
                      <button
                        id={`btn-download-${product.id}`}
                        onClick={() => handleDownloadBrochure(product)}
                        className="w-full flex items-center justify-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white font-black text-xs py-3.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-blue-900/10 cursor-pointer group/btn uppercase tracking-widest"
                      >
                        <Download className="w-4 h-4 text-white group-hover/btn:translate-y-0.5 transition-transform" />
                        <span>Download Technical Brochure</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-md mx-auto"
            >
              <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-800">No Matching Parts</h3>
              <p className="text-xs text-slate-500 mt-1 px-6">
                We couldn't find any products fitting "{searchQuery}" under the selected filter. Try revising your query or contact an engineer.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 text-xs font-bold text-blue-600 hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
