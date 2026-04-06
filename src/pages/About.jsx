import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";

// ─────────────────────────────────────────────────────────────────────────────
// AOS (Animate On Scroll) Setup
// ─────────────────────────────────────────────────────────────────────────────
const useAOS = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const observers = [];

    // Fade Up Observer
    const fadeUpObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-fade-up-visible");
          entry.target.classList.remove("aos-fade-up");
          fadeUpObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Fade Left Observer
    const fadeLeftObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-fade-left-visible");
          entry.target.classList.remove("aos-fade-left");
          fadeLeftObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Fade Right Observer
    const fadeRightObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-fade-right-visible");
          entry.target.classList.remove("aos-fade-right");
          fadeRightObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Scale Observer
    const scaleObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-scale-visible");
          entry.target.classList.remove("aos-scale");
          scaleObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Zoom In Observer
    const zoomObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-zoom-visible");
          entry.target.classList.remove("aos-zoom");
          zoomObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all elements with AOS classes
    document.querySelectorAll(".aos-fade-up").forEach(el => fadeUpObserver.observe(el));
    document.querySelectorAll(".aos-fade-left").forEach(el => fadeLeftObserver.observe(el));
    document.querySelectorAll(".aos-fade-right").forEach(el => fadeRightObserver.observe(el));
    document.querySelectorAll(".aos-scale").forEach(el => scaleObserver.observe(el));
    document.querySelectorAll(".aos-zoom").forEach(el => zoomObserver.observe(el));

    return () => {
      fadeUpObserver.disconnect();
      fadeLeftObserver.disconnect();
      fadeRightObserver.disconnect();
      scaleObserver.disconnect();
      zoomObserver.disconnect();
    };
  }, []);
};

// ─────────────────────────────────────────────────────────────────────────────
// ICON COMPONENTS (Minimal, line-art style)
// ─────────────────────────────────────────────────────────────────────────────
const IconMap = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconClock = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconUser = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconDiamond = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const IconShield = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconHeart = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const IconStar = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const IconBaby = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" />
    <circle cx="9" cy="9" r="1.5" />
    <circle cx="15" cy="9" r="1.5" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
  </svg>
);

const IconCompass = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// SECTION COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

// 1. HERO SECTION (Floating + Offset + INFINITE BOUNCE)
function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1128] via-[#0D1B3E] to-[#1a0a2e]" />
      
      {/* Abstract Background Shapes with slow float */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#C4175A]/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float-delay" />
      
      {/* Diagonal cut overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
      
      {/* Content - Offset and Floating with INFINITE BOUNCE */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="md:ml-[15%] animate-soft-bounce">
          {/* Split, offset brand header */}
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-light tracking-tight">
            <span className="block text-white">SET</span>
            <span className="block text-white/90 ml-12 md:ml-20 mt-2">
              Beauty <span className="text-[#C4175A]">Studio</span>
            </span>
          </h1>
          
          {/* Rotated tagline */}
          <div className="mt-12 flex justify-end">
            <p className="text-white/50 text-sm tracking-widest uppercase border-l-2 border-[#C4175A] pl-4 ml-auto">
              Intentional Beauty,<br />Expertly Crafted
            </p>
          </div>
        </div>
      </div>
      
      {/* Diagonal bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-16" style={{
        background: "linear-gradient(110deg, transparent 49%, #0A1128 49.5%, #0A1128 100%)"
      }} />
    </section>
  );
}

// 2. WHO WE ARE (Asymmetrical two-column)
function WhoWeAre() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128] to-[#0D1B3E]" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#C4175A]/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[35%_55%] gap-12 md:gap-8 items-center">
          {/* Image - Diagonally masked with AOS */}
          <div className="relative aos-fade-left">
            <div className="relative overflow-hidden" style={{
              clipPath: "polygon(0% 0%, 100% 0%, 85% 100%, 0% 100%)"
            }}>
              <div className="aspect-[4/5] relative">
                <img 
                  src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&h=800&fit=crop" 
                  alt="Luxury beauty salon interior with elegant decor"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#C4175A]/30 to-[#0A1128]/60" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white/60 text-xs tracking-wider uppercase">Luxury Studio</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#C4175A]/20 rounded-full blur-xl" />
          </div>
          
          {/* Text - With AOS fade right */}
          <div className="aos-fade-right">
            <div className="border-l-4 border-[#C4175A] pl-6 mb-6">
              <h2 className="text-4xl md:text-5xl font-light text-white">Who We Are</h2>
            </div>
            <p className="text-white/70 leading-relaxed mb-6 text-lg">
              SET Beauty Studio exists for those who refuse to compromise on quality. 
              Every service is performed with <span className="text-[#C4175A]">technical mastery</span> and artistic intention.
            </p>
            <p className="text-white/50 leading-relaxed">
              Our space is designed to make clients feel seen, cared for, and completely at ease — 
              because true luxury is feeling understood.
            </p>
            <div className="mt-8 pl-6 border-l-2 border-white/20">
              <p className="text-[#C4175A] text-2xl font-light italic">
                "Precision meets elegance"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 3. WALK-INS CARD (Floating, broken out of grid, rotated)
function WalkInsCard() {
  return (
    <section className="py-16 px-6 relative overflow-visible">
      <div className="max-w-5xl mx-auto aos-scale">
        <div 
          className="relative bg-gradient-to-br from-[#0D1B3E] to-[#1a0a2e] border border-[#C4175A]/30 rounded-2xl p-8 md:p-12 shadow-2xl mx-4 md:-mx-8"
          style={{
            transform: "rotate(0.5deg)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)"
          }}
        >
          <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#C4175A]/10 transform rotate-45 translate-x-10 -translate-y-10" />
          </div>
          <div className="absolute inset-0 rounded-2xl border border-white/5 pointer-events-none" />
          
          <div className="relative z-10 text-center">
            <h3 className="text-3xl md:text-4xl font-light text-white mb-2">
              Walk-Ins <span className="text-[#C4175A]">Welcome</span>
            </h3>
            <p className="text-[#C4175A]/70 text-sm tracking-wide mb-6">
              Because beauty doesn't always follow a schedule
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
              <div className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all">
                <p className="text-white/80 text-sm">Appointments are</p>
                <p className="text-white text-xl font-semibold">Prioritized</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all">
                <p className="text-white/80 text-sm">Walk-ins are</p>
                <p className="text-white text-xl font-semibold">Always Accommodated</p>
              </div>
            </div>
            
            <p className="text-white/50 text-sm max-w-md mx-auto">
              No premium charge for walk-ins. Same exceptional service, just less waiting.
            </p>
          </div>
          
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#C4175A]/20 rounded-full blur-md" />
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-blue-500/20 rounded-full blur-md" />
        </div>
      </div>
    </section>
  );
}

// 4. WHY CHOOSE US (Asymmetric card grid)
function WhyChooseUs() {
  const features = [
    { icon: <IconDiamond />, title: "Premium Products", desc: "Only the finest, dermatologist-tested products touch your skin and lashes.", size: "large", delay: "delay-0" },
    { icon: <IconStar />, title: "Expert Technicians", desc: "Certified, trained, and obsessed with perfection.", size: "small", delay: "delay-100" },
    { icon: <IconShield />, title: "Hygienic & Safe", desc: "Sterilized tools and a spotless environment.", size: "small", delay: "delay-200" },
    { icon: <IconHeart />, title: "Personalized Experience", desc: "Every client receives a custom consultation.", size: "large", delay: "delay-300" }
  ];
  
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] to-[#0D1B3E]" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 aos-fade-up">
          <h2 className="text-4xl md:text-5xl font-light text-white">Why Choose Us</h2>
          <div className="w-20 h-px bg-[#C4175A] mx-auto mt-4" />
        </div>
        
        <div className="grid md:grid-cols-4 gap-6 auto-rows-min">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`aos-fade-up ${feature.delay} bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 transition-all duration-300 hover:border-[#C4175A]/50 hover:translate-x-1 ${
                feature.size === "large" ? "md:col-span-2 md:row-span-1" : ""
              }`}
            >
              <div className="text-[#C4175A] mb-4">{feature.icon}</div>
              <h3 className="text-white text-lg font-medium mb-2">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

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
              className="inline-flex items-center gap-1.5 sm:gap-2 text-white/30 hover:text-[#C4175A] text-[11px] sm:text-xs transition-all duration-200 group py-1.5 sm:py-2"
            >
              <IconMap />
              <span className="group-hover:translate-x-1 transition-transform duration-200">Get Directions</span>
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

// 6. MOTHERHOOD SECTION (Editorial spread with actual mother-child image)
function MotherhoodSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1128] via-[#0D1B3E] to-[#1a0a2e]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C4175A]/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="aos-fade-right">
            <div className="mb-4">
              <IconBaby className="text-[#C4175A] mb-4 w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4 font-['Playfair_Display']">
              Beauty & <span className="text-[#C4175A]">Motherhood</span>
            </h2>
            <p className="text-[#C4175A]/70 text-lg mb-6 italic">
              "We understand that self-care and motherhood often go hand in hand."
            </p>
            <p className="text-white/60 leading-relaxed mb-6">
              SET Beauty Studio includes a dedicated kid-friendly section. Children can have their hair styled 
              while mothers enjoy their appointments uninterrupted.
            </p>
            <div className="inline-block bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <p className="text-white/40 text-xs">👶 Supervised relaxation area available</p>
            </div>
          </div>
          
          <div className="relative flex justify-center aos-scale">
            <div className="relative w-full max-w-[350px] mx-auto">
              <div className="aspect-square rounded-full overflow-hidden relative shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500&h=500&fit=crop" 
                  alt="Mother and child enjoying quality time at SET Beauty Studio"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/60 via-[#C4175A]/10 to-transparent" />
                <div className="absolute bottom-6 left-0 right-0 text-center">
                  <p className="text-white text-sm font-light tracking-wide bg-black/40 backdrop-blur-sm inline-block mx-auto px-4 py-1.5 rounded-full">
                    No need to choose
                  </p>
                </div>
              </div>
              <div className="absolute -inset-3 border border-[#C4175A]/20 rounded-full -z-10" />
              <div className="absolute -inset-6 border border-white/5 rounded-full -z-20" />
            </div>
            <svg className="absolute -top-8 -right-8 w-32 h-32 hidden lg:block" viewBox="0 0 100 100">
              <path d="M10,90 Q30,20 70,30 Q90,35 85,60" fill="none" stroke="#C4175A" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

// 7. APPOINTMENT POLICY (Split statement)
function AppointmentPolicy() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto aos-fade-up">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 border-y border-white/10">
          <div className="text-center md:text-left">
            <p className="text-white/40 text-xs tracking-wider mb-2">POLICY</p>
            <h3 className="text-white text-xl font-light">Appointment Priority</h3>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl text-[#C4175A]">✓</span>
              <span className="text-white/80">Walk-ins accommodated</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-white/20" />
            <div className="flex items-center gap-3">
              <span className="text-2xl text-[#C4175A]">⭐</span>
              <span className="text-white/80">Appointments prioritized</span>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-white/30 text-xs">Book ahead to guarantee your time</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// 8. MISSION & VALUES (Vertical timeline on desktop)
function MissionValues() {
  const values = [
    { number: "01", title: "Excellence", desc: "Every lash, every stroke, every detail — executed with surgical precision and artistic intention." },
    { number: "02", title: "Care", desc: "Clients are heard, respected, and treated like the only person in the room." },
    { number: "03", title: "Professionalism", desc: "Clear policies, transparent pricing, punctual service, and zero shortcuts." }
  ];
  
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] to-[#0D1B3E]" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 aos-fade-up">
          <h2 className="text-4xl md:text-5xl font-light text-white">Mission & Values</h2>
          <div className="w-20 h-px bg-[#C4175A] mx-auto mt-4" />
        </div>
        
        <div className="relative">
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#C4175A]/50 via-[#C4175A]/20 to-transparent hidden md:block" />
          
          <div className="space-y-12">
            {values.map((value, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-start md:items-center gap-6 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} aos-fade-up`} style={{ transitionDelay: `${idx * 150}ms` }}>
                <div className="w-full md:w-5/12">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-[#C4175A]/30 transition-all">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-[#C4175A] font-mono text-2xl">{value.number}</span>
                      <h3 className="text-white text-xl font-light">{value.title}</h3>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{value.desc}</p>
                  </div>
                </div>
                <div className="hidden md:block w-2/12 text-center">
                  <div className="w-3 h-3 bg-[#C4175A] rounded-full mx-auto animate-pulse-glow" />
                </div>
                <div className="w-full md:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 9. CLOSING STATEMENT (Broken typography)
function ClosingStatement() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B3E] to-[#0A1128]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4175A]/30 to-transparent" />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center aos-scale">
        <div className="mb-12">
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            <span className="text-white text-3xl md:text-4xl font-light">SET Beauty Studio</span> was not built to be just another salon. 
            It was built to be a sanctuary — where luxury meets intention, and every service is a quiet act of self-respect.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12">
          <div className="text-center">
            <p className="text-[#C4175A] text-4xl md:text-5xl font-light">Luxury</p>
            <p className="text-white/30 text-xs mt-1">without arrogance</p>
          </div>
          <div className="text-center">
            <p className="text-white text-2xl md:text-3xl font-light">Comfort</p>
            <p className="text-white/30 text-xs mt-1">without compromise</p>
          </div>
          <div className="text-center">
            <p className="text-white/70 text-xl md:text-2xl font-light italic">Intentional beauty</p>
            <p className="text-white/30 text-xs mt-1">without rushing</p>
          </div>
        </div>
        
        <div className="text-[#C4175A]/20 text-9xl -mt-4 mb-4">•</div>
        
        <div className="inline-block border-b border-[#C4175A]/50 pb-1">
          <a href="/services" className="text-white/60 text-sm tracking-wider hover:text-[#C4175A] transition-colors">
            view services
          </a>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export default function About() {
  useAOS();
  
  return (
    <Layout>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          background: #0A1128;
        }
        
        h1, h2, h3, .serif {
          font-family: 'Playfair Display', serif;
        }
        
        /* INFINITE BOUNCE ANIMATION FOR HERO */
        @keyframes softBounce {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        
        .animate-soft-bounce {
          animation: softBounce 3s ease-in-out infinite;
        }
        
        /* SLOW FLOAT FOR BACKGROUND SHAPES */
        @keyframes floatSlow {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(20px, -20px);
          }
        }
        
        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }
        
        .animate-float-delay {
          animation: floatSlow 10s ease-in-out infinite reverse;
        }
        
        /* PULSE GLOW FOR TIMELINE DOTS */
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(196, 23, 90, 0.4);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
            box-shadow: 0 0 0 8px rgba(196, 23, 90, 0);
          }
        }
        
        .animate-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        
        /* AOS - FADE UP */
        .aos-fade-up {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        
        .aos-fade-up-visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        /* AOS - FADE LEFT */
        .aos-fade-left {
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        
        .aos-fade-left-visible {
          opacity: 1;
          transform: translateX(0);
        }
        
        /* AOS - FADE RIGHT */
        .aos-fade-right {
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        
        .aos-fade-right-visible {
          opacity: 1;
          transform: translateX(0);
        }
        
        /* AOS - SCALE */
        .aos-scale {
          opacity: 0;
          transform: scale(0.9);
          transition: opacity 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        
        .aos-scale-visible {
          opacity: 1;
          transform: scale(1);
        }
        
        /* AOS - ZOOM */
        .aos-zoom {
          opacity: 0;
          transform: scale(0.95);
          transition: opacity 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        
        .aos-zoom-visible {
          opacity: 1;
          transform: scale(1);
        }
        
        /* Delay classes */
        .delay-0 { transition-delay: 0ms; }
        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
        .delay-400 { transition-delay: 400ms; }
        .delay-500 { transition-delay: 500ms; }
      `}</style>
      
      <main className="bg-[#0A1128]">
        <HeroSection />
        <WhoWeAre />
        <WalkInsCard />
        <WhyChooseUs />
        <LocationSection />
        <MotherhoodSection />
        <AppointmentPolicy />
        <MissionValues />
        <ClosingStatement />
      </main>
    </Layout>
  );
}