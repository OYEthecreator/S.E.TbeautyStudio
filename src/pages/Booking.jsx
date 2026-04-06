import React, { useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { Calendar, Clock, User, Phone, CheckCircle } from 'lucide-react';

export default function Booking() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate booking confirmation
    setIsSubmitted(true);
  };

  return (
    <Layout>
      <div className="min-h-[85vh] bg-gradient-to-br from-blue-50 to-pink-50 py-16 flex items-center justify-center relative overflow-hidden">
        {/* Background Decorative Blur */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-[#db2777]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-[#1e3a8a]/10 rounded-full blur-3xl"></div>

        <div className="max-w-xl w-full mx-4 relative z-10">
          {!isSubmitted ? (
            <div className="glass-panel rounded-3xl p-8 sm:p-12">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#1e3a8a] mb-2">Book an Appointment</h1>
                <p className="text-gray-500 text-sm">Fill out the details below to secure your spot.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Select Service</label>
                  <select required className="w-full bg-white/50 border border-white focus:border-[#db2777] rounded-xl px-4 py-3 outline-none transition-colors text-gray-700">
                    <option value="">-- Choose a service --</option>
                    <optgroup label="Lashes">
                      <option value="classic_lash">Classic Lash Extensions ($120)</option>
                      <option value="volume_lash">Volume Lash Extensions ($170)</option>
                    </optgroup>
                    <optgroup label="Hair Braiding">
                      <option value="knotless">Knotless Braids ($180+)</option>
                      <option value="box_braids">Box Braids ($150+)</option>
                    </optgroup>
                    <optgroup label="Hair Styling/Color">
                      <option value="silk_press">Silk Press ($85)</option>
                      <option value="color">Custom Color (From $200)</option>
                    </optgroup>
                    <optgroup label="Nails">
                      <option value="gel_mani">Signature Gel Manicure ($50)</option>
                      <option value="acrylic">Acrylic Full Set ($65+)</option>
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input required type="date" className="w-full bg-white/50 border border-white focus:border-[#db2777] rounded-xl pl-10 pr-4 py-3 outline-none transition-colors text-gray-700" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <select required className="w-full bg-white/50 border border-white focus:border-[#db2777] rounded-xl pl-10 pr-4 py-3 outline-none transition-colors text-gray-700">
                        <option value="">Select Time</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:30">11:30 AM</option>
                        <option value="13:00">01:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="16:30">04:30 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="text" placeholder="Jane Doe" className="w-full bg-white/50 border border-white focus:border-[#db2777] rounded-xl pl-10 pr-4 py-3 outline-none transition-colors text-gray-700" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="tel" placeholder="(555) 000-0000" className="w-full bg-white/50 border border-white focus:border-[#db2777] rounded-xl pl-10 pr-4 py-3 outline-none transition-colors text-gray-700" />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" className="w-full py-4 text-base">Confirm Appointment</Button>
                </div>
              </form>
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-12 text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                <CheckCircle className="text-green-500" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-[#1e3a8a] mb-4">Request Submitted!</h2>
              <p className="text-gray-500 mb-8">
                Your appointment request has been securely processed. Our team will contact you shortly to confirm your booking.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline" className="px-8">Book Another Service</Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
