
import React, { useState } from 'react';
import { ReservationData } from '../types';
import { CONTACT_INFO } from '../constants';
import { apiService } from '../api';

const Reservations: React.FC = () => {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: '',
    time: '',
    buffetType: 'Regular',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const result = await apiService.createReservation(formData);
    
    if (result.success) {
      setSubmitted(true);
    } else {
      setError(result.error || 'Failed to save reservation. Please try again.');
    }
    
    setIsSubmitting(false);
  };

  const bookingOptions = ['Regular', 'High Tea Buffet', 'Event', 'Iftar', 'Sehri'];

  if (submitted) {
    return (
      <div className="pt-40 pb-24 text-center px-4">
        <div className="max-w-md mx-auto bg-white p-12 rounded-3xl shadow-xl border border-stone-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-serif mb-4">Reservation Saved!</h2>
          <p className="text-stone-600 mb-8">
            Thank you, <strong>{formData.name}</strong>. Your reservation is now stored in our system. 
            A confirmation will be sent to your phone via WhatsApp shortly.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full bg-stone-900 text-white py-3 rounded-xl font-bold hover:bg-stone-800 transition-colors"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16">
        {/* Info Column */}
        <div className="lg:w-1/3 space-y-8">
          <div>
            <h1 className="text-5xl font-serif mb-6 leading-tight">Book Your <br /><span className="text-orange-600">Perfect Table</span></h1>
            <p className="text-stone-600 leading-relaxed text-lg">
              Whether it's a family dinner, a corporate event, or a festive gathering, we'll ensure your experience at Basti is unforgettable.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-sm border border-stone-100 space-y-4">
            <h4 className="font-bold text-orange-600 uppercase tracking-widest text-xs">Guidelines</h4>
            <ul className="space-y-3 text-sm text-stone-600">
              <li>• Records are synced with our MongoDB backend</li>
              <li>• Buffet reservations recommended for groups of 5+</li>
              <li>• Early booking advised for weekend slots</li>
              <li>• Tables are held for 15 minutes after the booked time</li>
            </ul>
          </div>

          <div className="p-6 bg-orange-600 rounded-2xl text-white shadow-xl shadow-orange-100">
            <h4 className="font-bold mb-2">Need Help?</h4>
            <p className="text-sm opacity-90 mb-4">Speak with our reservation manager directly</p>
            <p className="text-2xl font-bold">{CONTACT_INFO.phone}</p>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:w-2/3">
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-stone-100">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-bold">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Full Name</label>
                <input 
                  required
                  disabled={isSubmitting}
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/20 focus:border-orange-600 transition-all disabled:opacity-50"
                  placeholder="e.g. Ali Ahmed"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Phone / WhatsApp</label>
                <input 
                  required
                  disabled={isSubmitting}
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/20 focus:border-orange-600 transition-all disabled:opacity-50"
                  placeholder="+92 3XX XXXXXXX"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Email Address</label>
                <input 
                  type="email" 
                  disabled={isSubmitting}
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/20 focus:border-orange-600 transition-all disabled:opacity-50"
                  placeholder="ali@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Number of Guests</label>
                <input 
                  required
                  disabled={isSubmitting}
                  type="number" 
                  min="1"
                  max="100"
                  value={formData.guests}
                  onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/20 focus:border-orange-600 transition-all disabled:opacity-50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Date</label>
                <input 
                  required
                  disabled={isSubmitting}
                  type="date" 
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/20 focus:border-orange-600 transition-all disabled:opacity-50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Time Slot</label>
                <input 
                  required
                  disabled={isSubmitting}
                  type="time" 
                  value={formData.time}
                  onChange={e => setFormData({...formData, time: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/20 focus:border-orange-600 transition-all disabled:opacity-50"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-stone-700">Booking Type</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {bookingOptions.map(type => {
                    const isLocked = type === 'Iftar' || type === 'Sehri';
                    return (
                      <button
                        key={type}
                        type="button"
                        disabled={isLocked || isSubmitting}
                        onClick={() => !isLocked && setFormData({...formData, buffetType: type as any})}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center min-h-[50px] ${
                          isLocked 
                            ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed opacity-60'
                            : formData.buffetType === type 
                              ? 'bg-orange-600 text-white border-orange-600 shadow-lg shadow-orange-100' 
                              : 'bg-white text-stone-500 border-stone-200 hover:border-orange-600'
                        } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <span className="text-center">{type}</span>
                        {isLocked && (
                          <span className="text-[8px] font-medium opacity-70 mt-0.5">Ramadan Only</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-stone-700">Special Requests</label>
                <textarea 
                  rows={4}
                  disabled={isSubmitting}
                  value={formData.specialRequests}
                  onChange={e => setFormData({...formData, specialRequests: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-600/20 focus:border-orange-600 transition-all disabled:opacity-50"
                  placeholder="Birthdays, anniversaries, allergies, or corporate seating requirements..."
                ></textarea>
              </div>
              <div className="md:col-span-2 pt-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-orange-200 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Connecting to Database...
                    </>
                  ) : (
                    'Confirm Reservation'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
