
import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-white text-3xl font-serif mb-6">Basti: The Food Street</h3>
          <p className="mb-6 max-w-md text-stone-400">
            A vibrant dining destination in Bahria Town Phase III offering a diverse range of 300+ dishes, celebrating the authentic taste of Pakistani street food and global favorites.
          </p>
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer text-[10px] font-bold">FB</div>
            <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer text-[10px] font-bold">IG</div>
            <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer text-[10px] font-bold">YT</div>
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Visit Us</h4>
          <address className="not-italic text-stone-400 space-y-2">
            <p>{CONTACT_INFO.address}</p>
            <p>Tel: {CONTACT_INFO.phone}</p>
            <div className="pt-4">
              <p className="text-white font-medium">Opening Hours:</p>
              <p>{CONTACT_INFO.hours.weekdays}</p>
              <p>Sun: {CONTACT_INFO.hours.sunday}</p>
            </div>
          </address>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-3 text-stone-400">
            <li><Link to="/menu" className="hover:text-orange-500 transition-colors">Menu</Link></li>
            <li><Link to="/gallery" className="hover:text-orange-500 transition-colors">Gallery</Link></li>
            <li><Link to="/reservations" className="hover:text-orange-500 transition-colors">Reservations</Link></li>
            <li><Link to="/ramadan" className="hover:text-orange-500 transition-colors">Ramadan & Sehri Buffets</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-stone-800 text-center text-stone-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Basti: The Food Street. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
