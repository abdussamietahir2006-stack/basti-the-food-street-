
import React from 'react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif mb-4">Get In Touch</h1>
          <p className="text-stone-600">We're located in the heart of Bahria Town Rawalpindi</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="space-y-8 md:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
              <h4 className="font-bold text-orange-600 mb-4 uppercase tracking-widest text-xs">Our Address</h4>
              <p className="text-stone-800 text-lg leading-relaxed">{CONTACT_INFO.address}</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
              <h4 className="font-bold text-orange-600 mb-4 uppercase tracking-widest text-xs">Phone Numbers</h4>
              <p className="text-stone-800 text-lg leading-relaxed">{CONTACT_INFO.phone}</p>
              <p className="text-stone-400 text-sm mt-2">Available for calls & WhatsApp</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
              <h4 className="font-bold text-orange-600 mb-4 uppercase tracking-widest text-xs">Opening Hours</h4>
              <div className="space-y-2 text-stone-800">
                <div className="flex justify-between">
                  <span>Mon - Sat</span>
                  <span className="font-bold">{CONTACT_INFO.hours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-bold">{CONTACT_INFO.hours.sunday}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="md:col-span-2">
            <div className="bg-white p-4 rounded-3xl shadow-xl h-[600px] overflow-hidden border border-stone-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.549219363023!2d73.08272537651016!3d33.51307687336592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df8d4885888807%3A0xc622204c38210996!2sBasti%20The%20Food%20Street!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s" 
                className="w-full h-full rounded-2xl border-0"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="mt-8 text-center">
              <a 
                href={CONTACT_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-orange-600 font-bold hover:underline"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
