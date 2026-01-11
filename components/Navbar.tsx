
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Ramadan & Sehri Buffets', path: '/ramadan' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-bold text-orange-600 tracking-tighter leading-none">BASTI</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-semibold">The Food Street</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="text-stone-700 hover:text-orange-600 font-medium transition-colors whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/reservations" 
              className="bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-orange-700 transition-all transform hover:scale-105 shadow-md shadow-orange-200 whitespace-nowrap"
            >
              Book Table
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-600 hover:text-orange-600 p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 py-4 px-4 space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className="block text-stone-700 hover:text-orange-600 font-medium py-2 text-lg"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/reservations" 
            onClick={() => setIsOpen(false)}
            className="block bg-orange-600 text-white px-6 py-3 rounded-xl font-bold text-center"
          >
            Reserve Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
