import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#0A1535] text-white overflow-hidden ">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4175A]/60 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C4175A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">

          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/20 to-[#C4175A] flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">S</span>
              </div>
              <span className="text-[20px] font-black tracking-[-0.04em] text-white">
                SET<span className="text-[#C4175A]">.</span><span className="text-[#C4175A] font-light italic">Beauty</span>
              </span>
            </Link>
            <p className="text-[13px] text-white leading-relaxed max-w-xs">
              Professional Beauty & Grooming Services. Enhancing your natural beauty with premium care and luxury expertise.
            </p>
          </div>

          {/* Navigate */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.18em] mb-5">Navigate</h4>
            <ul className="space-y-3">
              {[
                { name: 'Services', path: '/services' },
               { name: 'Products', path: '/products' },
                { name: 'Payment Plans', path: '/payment-plans' },
                
                { name: 'Appointments', path: '/appointments' },
                
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },

              ].map((l) => (
                <li key={l.name}>
                  <Link to={l.path} className="text-[13px] text-white hover:text-white transition-colors duration-200">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.18em] mb-5">Services</h4>
            <ul className="space-y-3">
              {['Lash Services', 'Hair Braiding', 'Hair Styling & Color', 'Manicure & Pedicure'].map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-[13px] text-white hover:text-white transition-colors duration-200">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.18em] mb-5">Get in Touch</h4>
            <ul className="space-y-4">
              {[
                { Icon: MapPin, text: '1,Oba Yekini Ikate Lekki ,Lagos Island,Nigeria' },
                { Icon: Phone, text: '+234 707 714 5317' },
                { Icon: Mail, text: 'setbeautystudio@gmail.com' },
              ].map(({ Icon, text }, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#C4175A]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={13} className="text-[#C4175A]" />
                  </div>
                  <span className="text-[13px] text-white leading-relaxed whitespace-pre-line">{text}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-white">
            © {new Date().getFullYear()} SET Beauty Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-[12px] text-white hover:text-white/50 transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-[12px] text-white hover:text-white/50 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}