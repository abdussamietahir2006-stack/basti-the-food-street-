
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
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img src="https://www.allbahria.com/storage/products/681c549943b071746687129.jpeg" alt="Basti at Night" className="w-full h-full object-cover brightness-[0.4]"/>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight">Welcome to <span className="text-orange-500 italic">Basti</span>: The Food Street</h1>
          <p className="text-lg md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">Experience over 300+ authentic dishes. From sizzling BBQ to fusion delights, we bring the soul of Pakistan's streets to your table.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all">View Our Menu</Link>
            <Link to="/reservations" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-4 rounded-full font-bold text-lg transition-all">Reserve a Table</Link>
          </div>
        </div>
      </section>
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <img src="https://citybook.s3.ap-southeast-1.amazonaws.com/logo/1705996823171_2023-03-12%20%281%29.jpg" alt="Ambience" className="rounded-3xl shadow-2xl"/>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif">Rustic Vibes & Vibrant Flavors</h2>
            <p className="text-stone-600 text-lg">Basti offers a lively, street-food inspired dining experience in the heart of Bahria Town. Our rustic village-themed décor combined with outdoor seating creates the perfect atmosphere.</p>
            <Link to="/gallery" className="text-orange-600 font-bold border-b-2 border-orange-600">Explore Gallery</Link>
          </div>
        </div>
      </section>
      <section className="py-16 bg-orange-600 text-white text-center">
        <h2 className="text-3xl font-serif mb-4 italic">Not sure what to eat?</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <select value={mood} onChange={(e) => setMood(e.target.value)} className="bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white">
            <option className="text-stone-900" value="Happy">Happy & Celebratory</option>
            <option className="text-stone-900" value="Tired">Tired & Hungry</option>
          </select>
          <button onClick={handleAiSuggest} disabled={aiLoading} className="bg-white text-orange-600 px-8 py-2 rounded-lg font-bold">AI Suggest</button>
        </div>
        {recommendations.length > 0 && (
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {recommendations.map((rec, i) => (
              <div key={i} className="bg-white/10 p-6 rounded-2xl border border-white/20">
                <h4 className="font-bold text-xl mb-2">{rec.dish}</h4>
                <p className="text-sm opacity-80">{rec.reason}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
