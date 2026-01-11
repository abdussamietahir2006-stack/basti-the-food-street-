
import React from 'react';
import { Link } from 'react-router-dom';

const Ramadan: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-20 bg-stone-50/40 backdrop-blur-[2px] flex items-center justify-center">
        <div className="bg-white shadow-2xl p-12 rounded-[3rem] text-center max-w-lg mx-4">
          <h2 className="text-4xl font-serif mb-4">Opening for Ramadan</h2>
          <p className="text-stone-600 mb-8">Seasonal Iftar & Sehri buffets return during the Holy Month.</p>
          <Link to="/reservations" className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold">Book Regular Table</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 opacity-40">
        <h1 className="text-5xl font-serif text-center mb-16">Ramadan & Sehri</h1>
      </div>
    </div>
  );
};

export default Ramadan;
