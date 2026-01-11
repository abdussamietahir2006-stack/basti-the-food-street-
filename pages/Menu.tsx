
import React, { useState } from 'react';
import { MENU_ITEMS, CATEGORY_IMAGES } from '../constants';
import { MenuCategory } from '../types';

const Menu: React.FC = () => {
  // Available categories for the main menu, excluding internal/seasonal ones if needed
  const menuCategories = Object.values(MenuCategory).filter(c => c !== MenuCategory.RAMADAN);
  
  // State to track the currently active category tab
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.PAKISTANI);

  // Filter items based on active category
  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // Generic fallback for any broken images
    e.currentTarget.src = 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&q=80&w=1000';
  };

  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-serif mb-4 text-stone-900">Our Culinary Collection</h1>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-6"></div>
          <p className="text-stone-500 max-w-xl mx-auto text-lg italic">
            Select a category below to explore our detailed street food menu.
          </p>
        </div>

        {/* Navigation Tabs - Centered and Elegant */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 overflow-x-auto pb-4 px-2">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all text-sm uppercase tracking-wider border-2 whitespace-nowrap ${
                activeCategory === cat 
                  ? 'bg-orange-600 text-white border-orange-600 shadow-xl shadow-orange-200 scale-105' 
                  : 'bg-white text-stone-500 border-stone-200 hover:border-orange-300 hover:text-orange-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Section View: Left Image/Content, Right List */}
        <div key={activeCategory} className="animate-fade-in">
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-stone-100 overflow-hidden lg:flex min-h-[600px]">
            
            {/* Left Column: Visual Representation */}
            <div className="lg:w-2/5 relative h-80 lg:h-auto overflow-hidden bg-stone-900">
              <img 
                src={CATEGORY_IMAGES[activeCategory]} 
                alt={activeCategory} 
                onError={handleImageError}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent lg:bg-gradient-to-r"></div>
              <div className="absolute bottom-10 left-10 right-10 text-white lg:hidden">
                <h2 className="text-4xl font-serif">{activeCategory}</h2>
              </div>
            </div>

            {/* Right Column: Menu List */}
            <div className="lg:w-3/5 p-8 md:p-16 lg:p-20 flex flex-col justify-center">
              <div className="mb-12 hidden lg:block">
                <h2 className="text-4xl font-serif text-stone-900 mb-2">{activeCategory}</h2>
                <div className="w-16 h-1 bg-orange-600"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {filteredItems.map((item) => (
                  <div key={item.id} className="group border-b border-stone-100 pb-3 hover:border-orange-200 transition-colors">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-lg font-bold text-stone-800 group-hover:text-orange-600 transition-colors">
                        {item.name}
                      </h3>
                      <span className="flex-grow border-b-2 border-dotted border-stone-200 mx-2 mb-1.5 opacity-50"></span>
                      <span className="text-[10px] text-stone-400 font-bold tracking-widest uppercase">Select</span>
                    </div>
                    <p className="text-stone-400 text-[11px] font-medium tracking-tight italic">
                      Traditional Basti Signature Preparation
                    </p>
                  </div>
                ))}
              </div>

              {/* Category Footer Note */}
              <div className="mt-16 pt-8 border-t border-stone-100 flex items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600 font-serif text-xl italic border border-orange-100 shadow-sm">
                    B
                  </div>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed max-w-lg">
                  Every dish in our <strong>{activeCategory}</strong> selection is crafted with spices ground in-house and served piping hot. 
                  Customize your heat levels with our server for the perfect experience.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Global CTA */}
        <div className="mt-20 text-center space-y-8">
          <p className="text-stone-400 italic">Hosting a large party? Ask about our group platters and customized menus.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#/reservations" className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-orange-100">
              Book a Table
            </a>
            <a href="#/contact" className="bg-stone-900 hover:bg-stone-800 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl">
              Find Our Location
            </a>
          </div>
        </div>
      </div>
      
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Menu;