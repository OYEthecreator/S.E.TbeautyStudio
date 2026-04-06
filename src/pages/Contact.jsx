import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';


// ─────────────────────────────────────────────────────────────────────────────
// CUSTOM SVG ICONS
// ─────────────────────────────────────────────────────────────────────────────
const MapPinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const StarIcon = ({ filled = false }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#C4175A" : "none"} stroke="#C4175A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21c3 0 7-1 7-8V5H3v8h4c0 2-1 4-4 4v4zm11 0c3 0 7-1 7-8V5h-7v8h4c0 2-1 4-4 4v4z" />
  </svg>
);
  <Location />
// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION HOOK
// ─────────────────────────────────────────────────────────────────────────────
const useSoftAOS = () => {
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const createObserver = (className) => new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(`${className}-visible`);
        }
      });
    }, observerOptions);

    const observers = [
      { sel: ".aos-fade", obs: createObserver("aos-fade") },
      { sel: ".aos-fade-left", obs: createObserver("aos-fade-left") },
      { sel: ".aos-fade-right", obs: createObserver("aos-fade-right") },
      { sel: ".aos-scale", obs: createObserver("aos-scale") }
    ];

    observers.forEach(({ sel, obs }) => document.querySelectorAll(sel).forEach(el => obs.observe(el)));
    return () => observers.forEach(({ obs }) => obs.disconnect());
  }, []);
};

// ─────────────────────────────────────────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1128] via-[#0D1B3E] to-[#1a0a2e]" />
      <div className="absolute top-20 right-0 w-64 h-64 md:w-96 md:h-96 bg-[#C4175A]/10 rounded-full blur-[100px] animate-float-slow" />
      <div className="absolute bottom-20 left-0 w-64 h-64 md:w-80 md:h-80 bg-blue-500/10 rounded-full blur-[100px] animate-float-delay" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-20">
        <div className="animate-soft-bounce">
          <h1 className="text-6xl sm:text-8xl lg:text-[10rem] font-light tracking-tighter leading-none">
            <span className="block text-white">Contact</span>
            <span className="block text-[#C4175A] ml-8 sm:ml-20 mt-2">Us</span>
          </h1>
          <div className="mt-8 md:mt-12 flex justify-end">
            <p className="text-white/50 text-[10px] sm:text-xs tracking-[0.2em] uppercase border-l border-[#C4175A] pl-4 max-w-[200px]">
              We're Here to Help,<br />Reach Out Anytime
            </p>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0A1128] to-transparent pointer-events-none" />
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REVIEW SECTION
// ─────────────────────────────────────────────────────────────────────────────
function ReviewSection() {
  const [reviews, setReviews] = useState([
    { id: 1, name: "Sarah Johnson", rating: 5, text: "Absolutely amazing experience! The lash extensions are perfection. The staff is so professional and the studio is gorgeous.", date: "2 weeks ago", verified: true },
    { id: 2, name: "Michelle Okonkwo", rating: 5, text: "Best beauty studio in Lekki! The kid-friendly section is a lifesaver. I could relax knowing my daughter was having fun too.", date: "1 month ago", verified: true },
    { id: 3, name: "Amina Bello", rating: 4, text: "Beautiful space and wonderful service. My makeup lasted all night! Will definitely be back.", date: "3 weeks ago", verified: true }
  ]);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, text: "" });
  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="mt-32 aos-fade">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-light text-white font-['Playfair_Display']">Client <span className="text-[#C4175A]">Reviews</span></h2>
        <div className="w-12 h-px bg-[#C4175A] mx-auto mt-4 mb-6" />
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(star => <StarIcon key={star} filled={star <= Math.round(averageRating)} />)}
          </div>
          <p className="text-white/40 text-xs tracking-widest uppercase">{averageRating} / 5.0 — {reviews.length} total reviews</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {reviews.map((review, idx) => (
          <div key={review.id} className={`glass-panel rounded-3xl p-8 flex flex-col justify-between hover:border-[#C4175A]/40 transition-all duration-500 aos-scale delay-${idx * 100}`}>
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C4175A]/10 border border-[#C4175A]/20 flex items-center justify-center text-[#C4175A] font-medium">{review.name.charAt(0)}</div>
                  <div>
                    <h4 className="text-white text-sm font-medium">{review.name}</h4>
                    <div className="flex gap-0.5 mt-0.5">
                      {[1, 2, 3, 4, 5].map(star => <StarIcon key={star} filled={star <= review.rating} />)}
                    </div>
                  </div>
                </div>
                {review.verified && <span className="text-[9px] text-green-400 bg-green-400/5 border border-green-400/20 px-2 py-0.5 rounded-full uppercase tracking-tighter">Verified</span>}
              </div>
              <p className="text-white/60 text-sm leading-relaxed italic">"{review.text}"</p>
            </div>
            <p className="text-white/20 text-[10px] mt-6 uppercase tracking-widest">{review.date}</p>
          </div>
        ))}
      </div>

      <div className="text-center">
        {!showReviewForm ? (
          <button onClick={() => setShowReviewForm(true)} className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-8 py-4 text-white/80 text-xs uppercase tracking-[0.2em] hover:bg-[#C4175A] hover:text-white transition-all duration-500 group">
            <QuoteIcon />
            Drop a Review
          </button>
        ) : (
          <div className="glass-panel rounded-3xl p-8 max-w-xl mx-auto aos-scale">
            <h3 className="text-white text-xl font-light mb-6">Share Your Experience</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowReviewForm(false); }}>
              <input type="text" placeholder="Your Name" className="w-full rounded-xl px-5 py-4 text-sm bg-white/5 border border-white/10 text-white focus:border-[#C4175A] outline-none transition-all" required />
              <textarea placeholder="Your message..." rows="4" className="w-full rounded-xl px-5 py-4 text-sm bg-white/5 border border-white/10 text-white focus:border-[#C4175A] outline-none transition-all resize-none" required />
              <div className="flex gap-4">
                <Button className="flex-1 bg-[#C4175A] text-xs uppercase tracking-widest py-4">Post Review</Button>
                <button type="button" onClick={() => setShowReviewForm(false)} className="px-6 text-white/40 text-xs uppercase tracking-widest hover:text-white transition-colors">Cancel</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN CONTACT COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function Contact() {
  useSoftAOS();

  return (
    <Layout>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        html { scroll-behavior: smooth; }
        body { background: #0A1128; color: white; font-family: 'Inter', sans-serif; }
        .glass-panel { background: rgba(13, 27, 62, 0.4); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.05); }
        .animate-float-slow { animation: float 15s ease-in-out infinite; }
        .animate-float-delay { animation: float 18s ease-in-out infinite reverse; }
        @keyframes float { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-20px) scale(1.05); } }
        .aos-fade, .aos-fade-left, .aos-fade-right, .aos-scale { opacity: 0; transition: all 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .aos-fade { transform: translateY(40px); }
        .aos-fade-left { transform: translateX(-40px); }
        .aos-fade-right { transform: translateX(40px); }
        .aos-scale { transform: scale(0.96); }
        .aos-fade-visible, .aos-fade-left-visible, .aos-fade-right-visible, .aos-scale-visible { opacity: 1; transform: translate(0) scale(1); }
        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
      `}</style>

      <main className="bg-[#0A1128] overflow-x-hidden">
        <HeroSection />

        <div className="max-w-7xl mx-auto px-6 py-24 sm:py-32">
          {/* Section Header */}
          <div className="mb-20 aos-fade">
            <p className="text-[#C4175A] text-[10px] uppercase tracking-[0.4em] mb-4">Connect with us</p>
            <h2 className="text-4xl sm:text-6xl font-light font-['Playfair_Display']">Get In <span className="italic">Touch</span></h2>
            <p className="text-white/40 mt-6 max-w-xl text-sm sm:text-base leading-relaxed">
              Experience the art of beauty. Whether you have a question about our services or want to book a private session, our team is ready to assist.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="glass-panel rounded-3xl p-8 aos-fade-left">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#C4175A]/10 flex items-center justify-center text-[#C4175A] shrink-0"><MapPinIcon /></div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Our Studio</h3>
                    <p className="text-white/50 text-sm leading-relaxed">1 Oba Yekini, Ikate, Lekki<br />Lagos, Nigeria</p>
                    <div className="mt-4 flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-widest">
                      <ClockIcon /> <span>Mon–Sat: 10am – 7pm</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-8 aos-fade-left delay-100">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#C4175A]/10 flex items-center justify-center text-[#C4175A] shrink-0"><PhoneIcon /></div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Inquiries</h3>
                    <p className="text-white/50 text-sm">+234 812 345 6789</p>
                    <p className="text-white/50 text-sm mt-1">hello@setbeauty.com</p>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-8 aos-fade-left delay-200">
                <h3 className="text-xs uppercase tracking-[0.3em] text-white/30 mb-6">Social Discovery</h3>
                <div className="flex gap-4">
                  {[InstagramIcon, FacebookIcon, WhatsAppIcon].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:border-[#C4175A] hover:text-[#C4175A] transition-all duration-300">
                      <Icon />
                    </a>
                  ))}
                </div>
                
              </div>
            </div>
               
            {/* Contact Form */}
            <div className="lg:col-span-7 aos-fade-right">
              <div className="glass-panel rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-white pointer-events-none font-['Playfair_Display'] text-9xl">S</div>
                <h3 className="text-2xl font-light mb-2">Send a Message</h3>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-10">Average response: 2 hours</p>
                
                <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-[#C4175A] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Last Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-[#C4175A] outline-none transition-all" />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-[#C4175A] outline-none transition-all" />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Message</label>
                    <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-[#C4175A] outline-none transition-all resize-none" />
                  </div>
                  <div className="sm:col-span-2 pt-4">
                    <Button className="w-full py-5 text-xs uppercase tracking-[0.3em] bg-[#C4175A] hover:bg-[#a0134a]">Send Message</Button>
                  </div>
                </form>
              </div>
            </div>
          </div>


          <ReviewSection />

          <div className="mt-32 text-center aos-fade">
            <div className="inline-block w-12 h-px bg-[#C4175A]/30 mb-8" />
            <p className="text-white/30 text-xs tracking-[0.3em] uppercase max-w-sm mx-auto leading-loose">
              SET Beauty Studio — Refining the art of the aesthetic.
            </p>
          </div>
        </div>
      </main>
    </Layout>
  );
}