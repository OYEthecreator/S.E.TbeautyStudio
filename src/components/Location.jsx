import React from 'react';
import { Map as IconMap, Compass as IconCompass } from 'lucide-react';

// 5. LOCATION SECTION (Deconstructed layout - FULLY WORKING MAP)
export function LocationSection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B3E] to-[#0A1128]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 aos-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white font-['Playfair_Display']">
            Our Location
          </h2>
          <div className="w-16 sm:w-20 h-px bg-[#C4175A] mx-auto mt-3 sm:mt-4" />
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aos-zoom">
          <div className="w-full">
            <iframe
              title="SET Beauty Studio Location - 1 Oba Yekini, Ikate, Lekki, Lagos"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.062244927731!2d3.4411747!3d6.455087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf4e5d8e8e8e5%3A0x8e8e8e8e8e8e8e8e!2s1%20Oba%20Yekini%2C%20Ikate%2C%20Lekki%2C%20Lagos!5e0!3m2!1sen!2sng!4v1234567890"
              className="w-full h-[260px] sm:h-[320px] md:h-[400px] lg:h-[460px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className={`
            absolute
            bottom-3 left-3 right-3
            sm:bottom-4 sm:left-4 sm:right-4
            md:left-auto md:right-5 md:bottom-5
            lg:right-6 lg:bottom-6
            md:w-72 lg:w-80
            bg-[#0D1B3E]/95 backdrop-blur-md
            border border-white/10
            rounded-xl
            p-3 sm:p-4 md:p-5 lg:p-6
            shadow-xl
            transition-all duration-300
            hover:shadow-[0_0_30px_rgba(196,23,90,0.1)]
            hover:border-[#C4175A]/30
          `}>
            <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#C4175A]/40 to-transparent" />
            <h3 className="text-white text-sm sm:text-base md:text-lg font-medium mb-1 sm:mb-2 font-['Playfair_Display']">
              SET Beauty Studio
            </h3>
            <p className="text-white/40 text-[11px] sm:text-xs md:text-sm mb-2 sm:mb-3 leading-relaxed">
              1 Oba Yekini, Ikate, Lekki
            </p>
            <p className="text-white/20 text-[10px] sm:text-[11px] mb-2 sm:mb-3">
              ⏰ Mon–Sat: 10am – 7pm
            </p>
            <a
              href="https://www.google.com/maps/dir//1+Oba+Yekini,+Ikate,+Lekki,+Lagos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 text-white hover:text-[#C4175A] text-[11px] sm:text-xs transition-all duration-200 group py-1.5 sm:py-2"
            >
              <IconMap size={14} />
              <span className="group-hover:translate-x-1 transition-transform duration-200 text-shadow-white">Get Directions</span>
            </a>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 md:mt-16 grid md:grid-cols-2 gap-6 sm:gap-8">
          <div className="aos-fade-right">
            <h3 className="text-xl sm:text-2xl font-light text-white mb-4 sm:mb-6 flex items-center gap-2">
              <IconCompass className="text-[#C4175A] w-5 h-5 sm:w-6 sm:h-6" />
              How to Locate Us
            </h3>
            <div className="space-y-3 sm:space-y-4">
              {[
                "Located in the heart of Ikate, Lekki",
                "Easily accessible from Lekki Phase 1",
                "Close to Admiralty Way & major roads",
                "Safe, well-lit, easy to find — day or evening"
              ].map((point, idx) => (
                <div key={idx} className="flex items-start gap-2 sm:gap-3 group">
                  <span className="text-[#C4175A] font-mono text-xs sm:text-sm flex-shrink-0">0{idx + 1}</span>
                  <p className="text-white/50 text-xs sm:text-sm leading-relaxed group-hover:text-white/70 transition-colors">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-4 sm:p-6 border border-white/5 hover:border-[#C4175A]/20 transition-all aos-fade-left">
            <p className="text-white/30 text-[10px] sm:text-xs tracking-wider mb-2">📍 LANDMARK</p>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
              Close to Ikate Roundabout — <br className="hidden sm:block" />
              2 minutes from Lekki Phase 1 Gate
            </p>
            <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-white/5">
              <p className="text-white/20 text-[10px] sm:text-xs">🚗 Ample parking available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}