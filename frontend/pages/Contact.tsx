
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import { apiService } from '../api';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    const result = await apiService.sendMessage(formData);
    
    if (result.success) {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus('error');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif mb-4 text-stone-900">Get In Touch</h1>
          <p className="text-stone-600 text-lg">We're located in the heart of Bahria Town Rawalpindi. Drop by or leave us a message!</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="space-y-8 lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 transform hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h4 className="font-bold text-stone-900 mb-2 uppercase tracking-widest text-xs">Our Address</h4>
              <p className="text-stone-600 leading-relaxed">{CONTACT_INFO.address}</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 transform hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <h4 className="font-bold text-stone-900 mb-2 uppercase tracking-widest text-xs">Phone Numbers</h4>
              <p className="text-stone-600 leading-relaxed font-medium">{CONTACT_INFO.phone}</p>
              <p className="text-stone-400 text-xs mt-1 italic">Available for calls & WhatsApp</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 transform hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h4 className="font-bold text-stone-900 mb-4 uppercase tracking-widest text-xs">Opening Hours</h4>
              <div className="space-y-3 text-stone-600 text-sm">
                <div className="flex justify-between border-b border-stone-50 pb-2">
                  <span>Mon - Sat</span>
                  <span className="font-bold text-stone-900">{CONTACT_INFO.hours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-bold text-stone-900">{CONTACT_INFO.hours.sunday}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2 space-y-12">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-stone-100">
              <div className="mb-8">
                <h2 className="text-3xl font-serif mb-2">Leave a Message</h2>
                <div className="w-12 h-1 bg-orange-600 rounded-full"></div>
              </div>

              {status === 'success' && (
                <div className="mb-8 p-4 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex items-center gap-3 animate-fade-in">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span className="font-medium">Thank you! Your message has been sent to our team.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Your Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Hassan Raza"
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/10 focus:border-orange-600 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="hassan@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/10 focus:border-orange-600 transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Subject</label>
                  <input 
                    type="text" 
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    placeholder="Feedback"
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/10 focus:border-orange-600 transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea 
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/10 focus:border-orange-600 transition-all resize-none"
                  ></textarea>
                </div>
                <div className="md:col-span-2 pt-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-stone-800 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
            <div className="bg-white p-4 rounded-[2.5rem] shadow-xl h-[450px] overflow-hidden border border-stone-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.549219363023!2d73.08272537651016!3d33.51307687336592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df8d4885888807%3A0xc622204c38210996!2sBasti%20The%20Food%20Street!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s" 
                className="w-full h-full rounded-[2rem] border-0"
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Working CTA Links at the end of the page */}
        <div className="mt-24 text-center space-y-8 animate-fade-in">
          <div className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Next Steps
          </div>
          <h2 className="text-4xl font-serif text-stone-900">Ready to Experience Basti?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/menu" 
              className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-orange-100"
            >
              Explore Full Menu
            </Link>
            <Link 
              to="/reservations" 
              className="bg-stone-900 hover:bg-stone-800 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl"
            >
              Book a Table Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
