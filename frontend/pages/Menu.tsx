
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS, CATEGORY_IMAGES } from '../constants';
import { MenuCategory } from '../types';

const Menu: React.FC = () => {
  const menuCategories = Object.values(MenuCategory).filter(c => c !== MenuCategory.RAMADAN);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.PAKISTANI);
  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-serif text-center mb-12">Our Culinary Collection</h1>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuCategories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-8 py-3 rounded-full font-bold transition-all border-2 ${activeCategory === cat ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-stone-500 border-stone-200'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="bg-white rounded-[2.5rem] shadow-2xl border overflow-hidden lg:flex min-h-[600px]">
          <div className="lg:w-2/5 h-80 lg:h-auto"><img src={CATEGORY_IMAGES[activeCategory]} className="w-full h-full object-cover" alt={activeCategory}/></div>
          <div className="lg:w-3/5 p-8 md:p-16 flex flex-col justify-center">
            <h2 className="text-4xl font-serif mb-6">{activeCategory}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <div key={item.id} className="border-b pb-3 flex justify-between">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <span className="text-stone-400 text-xs">Signature</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global CTA */}
        <div className="mt-20 text-center space-y-8">
          <p className="text-stone-400 italic">Hosting a large party? Ask about our group platters and customized menus.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/reservations" className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-orange-100">
              Book a Table
            </Link>
            <Link to="/contact" className="bg-stone-900 hover:bg-stone-800 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl">
              Find Our Location
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
