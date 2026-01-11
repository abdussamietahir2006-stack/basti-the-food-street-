import React from 'react';
import { Link } from 'react-router-dom';

const Ramadan: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen relative overflow-hidden">
      {/* Locked Overlay */}
      <div className="absolute inset-0 z-20 bg-stone-50/40 backdrop-blur-[2px] pointer-events-none flex items-center justify-center">
        <div className="bg-white/90 shadow-2xl border border-orange-100 p-8 md:p-12 rounded-[3rem] text-center max-w-lg mx-4 pointer-events-auto transform -rotate-1">
          <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-4xl font-serif mb-4 text-stone-900">Opening for Ramadan</h2>
          <p className="text-stone-600 mb-8 leading-relaxed">
            Our legendary Iftar & Sehri buffets are seasonal. This section will go live at the start of the Holy Month. 
            Stay tuned for the 2025 menu reveal!
          </p>
          <Link 
            to="/reservations" 
            className="inline-block bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-700 transition-all"
          >
            Pre-Book Table (Regular)
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 opacity-40 grayscale-[0.5]">
        <div className="relative h-[400px] rounded-[3rem] overflow-hidden mb-16 shadow-2xl">
          <img 
            src="https://www.allbahria.com/storage/products/681c549943b071746687129.jpeg" 
            alt="Ramadan at Basti" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-8">
            <h1 className="text-5xl md:text-7xl font-serif mb-4">Ramadan & Sehri Buffets</h1>
            <p className="text-xl opacity-90 italic">Join us for the most grand Iftar & Sehri Buffets in Rawalpindi</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Iftar Section */}
          <div className="bg-white rounded-[3rem] p-10 shadow-lg border-t-8 border-orange-500">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-4xl font-serif text-stone-800">Grand Iftar Buffet</h2>
                <p className="text-orange-600 font-bold mt-2">Sunset (Maghrib) until 9:00 PM</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Price</span>
                <p className="text-3xl font-bold text-stone-800">Rs. 2,929</p>
                <p className="text-[10px] text-stone-400 font-medium">per person + tax</p>
              </div>
            </div>
            
            <p className="text-stone-600 mb-8 leading-relaxed">
              Experience a feast of over 100+ dishes including traditional Pakistani curries, live BBQ stations, biryanis, fresh salads, refreshing juices, and our signature dessert collection.
            </p>

            <div className="space-y-4 mb-10">
              <h4 className="font-bold text-stone-800 uppercase text-sm tracking-widest">Highlight Inclusions</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-stone-600">
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                  Dates & Samosas
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                  Chicken Karahi
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                  Assorted Pakoras
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                  Live BBQ Platter
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                  Basti Special Jalebi
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                  Unlimited Beverages
                </div>
              </div>
            </div>

            <button disabled className="block w-full text-center bg-stone-200 text-stone-500 py-4 rounded-2xl font-bold cursor-not-allowed">
              Coming Soon
            </button>
          </div>

          {/* Sehri Section */}
          <div className="bg-white rounded-[3rem] p-10 shadow-lg border-t-8 border-emerald-500">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-4xl font-serif text-stone-800">Special Sehri Buffet</h2>
                <p className="text-emerald-600 font-bold mt-2">Midnight until Fajr Azan</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Price</span>
                <p className="text-3xl font-bold text-stone-800">Rs. 1,919</p>
                <p className="text-[10px] text-stone-400 font-medium">per person + tax</p>
              </div>
            </div>
            
            <p className="text-stone-600 mb-8 leading-relaxed">
              Start your fast with a traditional pre-dawn meal featuring fresh parathas, various egg styles, desi curries, lassi, and warming beverages.
            </p>

            <div className="space-y-4 mb-10">
              <h4 className="font-bold text-stone-800 uppercase text-sm tracking-widest">Highlight Inclusions</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-stone-600">
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                  Fresh Parathas
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                  Achari Omelettes
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                  Paya & Nihari
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                  Chana Masala
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                  Sweet Lassi
                </div>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                  Basti Special Chai
                </div>
              </div>
            </div>

            <button disabled className="block w-full text-center bg-stone-200 text-stone-500 py-4 rounded-2xl font-bold cursor-not-allowed">
              Coming Soon
            </button>
          </div>
        </div>

        <div className="mt-16 text-center text-stone-500 italic">
          <p>* Early booking is highly advised during Ramadan to secure your preferred slots.</p>
          <p>* For corporate groups of 50+, special pricing may apply. Contact us for details.</p>
        </div>
      </div>
    </div>
  );
};

export default Ramadan;