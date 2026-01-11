
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getFoodRecommendation } from '../geminiService';

const Home: React.FC = () => {
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [mood, setMood] = useState('Happy');

  const handleAiSuggest = async () => {
    setAiLoading(true);
    const recs = await getFoodRecommendation(mood, 'No restrictions');
    setRecommendations(recs || []);
    setAiLoading(false);
  };

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://www.allbahria.com/storage/products/681c549943b071746687129.jpeg" 
            alt="Basti at Night" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <div className="inline-block bg-orange-600/20 backdrop-blur-md px-4 py-1 rounded-full border border-orange-500/30 text-orange-400 font-bold mb-6 text-sm uppercase tracking-widest">
            Bahria Town Phase III, Rawalpindi
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight drop-shadow-2xl">
            Welcome to <span className="text-orange-500 italic">Basti</span>: The Food Street
          </h1>
          <p className="text-lg md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Experience over 300+ authentic dishes. From sizzling BBQ to fusion delights, we bring the soul of Pakistan's streets to your table.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-orange-900/40">
              View Our Menu
            </Link>
            <Link to="/reservations" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-4 rounded-full font-bold text-lg transition-all">
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* About Quick Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://citybook.s3.ap-southeast-1.amazonaws.com/logo/1705996823171_2023-03-12%20%281%29.jpg" 
              alt="Ambience" 
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-orange-100 rounded-3xl -z-0"></div>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">Rustic Vibes & Vibrant Flavors</h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Basti offers a lively, street-food inspired dining experience in the heart of Bahria Town. 
              Our rustic village-themed décor combined with outdoor seating creates the perfect atmosphere for family gatherings and weekend celebrations.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center text-stone-700 font-medium">
                <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mr-3 text-xs">✓</span>
                Over 300+ Dishes
              </li>
              <li className="flex items-center text-stone-700 font-medium">
                <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mr-3 text-xs">✓</span>
                Live Music on Weekends
              </li>
              <li className="flex items-center text-stone-700 font-medium">
                <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mr-3 text-xs">✓</span>
                Indoor & Outdoor Seating
              </li>
            </ul>
            <Link to="/gallery" className="inline-block text-orange-600 font-bold border-b-2 border-orange-600 pb-1 hover:text-orange-700 hover:border-orange-700 transition-colors">
              Explore Our Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* AI Suggestion Tool */}
      <section className="py-16 bg-orange-600 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl font-serif mb-4 italic">Not sure what to eat?</h2>
          <p className="mb-8 opacity-90 text-lg">Let our Gemini AI Assistant suggest the perfect dish for your mood.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <select 
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <option className="text-stone-900" value="Happy">Happy & Celebratory</option>
              <option className="text-stone-900" value="Tired">Tired & Hungry</option>
              <option className="text-stone-900" value="Adventurous">Feeling Adventurous</option>
              <option className="text-stone-900" value="Relaxed">Relaxed & Casual</option>
            </select>
            <button 
              onClick={handleAiSuggest}
              disabled={aiLoading}
              className="bg-white text-orange-600 px-8 py-2 rounded-lg font-bold hover:bg-orange-50 transition-colors disabled:opacity-50"
            >
              {aiLoading ? 'Thinking...' : 'Get Recommendations'}
            </button>
          </div>

          {recommendations.length > 0 && (
            <div className="grid sm:grid-cols-3 gap-6 animate-fade-in">
              {recommendations.map((rec, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                  <h4 className="font-bold text-xl mb-2">{rec.dish}</h4>
                  <p className="text-sm opacity-80 leading-snug">{rec.reason}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      {/* Ramadan Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-1 bg-stone-100 text-stone-600 rounded-full mb-4 text-xs font-bold uppercase tracking-widest">Seasonal</div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Celebrate Ramadan with Us</h2>
          <p className="text-stone-600 text-lg mb-12 max-w-2xl mx-auto">
            Experience the spirit of Ramadan with our grand Iftar and Sehri buffets. 
            Over 100+ dishes including live BBQ, traditional desserts, and refreshing drinks.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-8 border border-orange-100 rounded-3xl bg-orange-50/50 hover:bg-orange-50 transition-colors group">
              <h3 className="text-2xl font-serif mb-2 text-orange-800">Iftar Buffet</h3>
              <p className="text-orange-600 font-bold text-3xl mb-4">Rs. 2,929</p>
              <p className="text-stone-600 mb-6">100+ items from Sunset to 9 PM</p>
              <Link to="/ramadan" className="text-orange-600 font-bold group-hover:underline">View Details &rarr;</Link>
            </div>
            <div className="p-8 border border-emerald-100 rounded-3xl bg-emerald-50/50 hover:bg-emerald-50 transition-colors group">
              <h3 className="text-2xl font-serif mb-2 text-emerald-800">Sehri Buffet</h3>
              <p className="text-emerald-600 font-bold text-3xl mb-4">Rs. 1,919</p>
              <p className="text-stone-600 mb-6">Midnight to Fajr Azan</p>
              <Link to="/ramadan" className="text-emerald-600 font-bold group-hover:underline">View Details &rarr;</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
