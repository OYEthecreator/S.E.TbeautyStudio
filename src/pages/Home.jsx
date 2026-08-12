import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { Calendar, Star, ShieldCheck, ArrowRight, Play, Check, Quote } from 'lucide-react';
import FAQList from '../components/FAQList';
import { LocationSection } from '../components/Location';
import lashImg from "../assets/lash-image.png";
import braidsImg from "../assets/braid-image.png";
import colorImg from "../assets/haircolor-image.png";
import logo from "../assets/logo.png";

export default function Home() {
  // Splash intro: shows once on load, holds briefly, then fades out
  // completely to reveal the homepage underneath. It never pushes
  // the hero down — it sits on top as a fixed overlay.
  const [showIntro, setShowIntro] = useState(true);
  const [introFading, setIntroFading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const fadeTimer = setTimeout(() => setIntroFading(true), 5000);
    const removeTimer = setTimeout(() => {
      setShowIntro(false);
      document.body.style.overflow = '';
    }, 2300);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <Layout>

      {showIntro && (
        <div
          className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#FAF9F7] overflow-hidden transition-opacity duration-700 ease-out ${
            introFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {/* Ambient brand-color glows, tying into the rest of the site */}
          <div className="absolute top-1/4 -left-32 w-72 h-72 rounded-full bg-[#0A1535]/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-[#C4175A]/6 blur-3xl pointer-events-none" />

          {/* Logo + subtext */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center animate-[introIn_0.9s_ease-out]">
            <img
              src={logo}
              alt="SET Beauty Studio"
              className="w-[180px] sm:w-[240px] lg:w-[280px] h-auto select-none"
              draggable="false"
            />
            <div className="w-10 h-px bg-[#0A1535]/25 mt-8 mb-6" />
            <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.35em] uppercase text-[#0A1535]/50">
              Where Beauty Meets Precision
            </p>
          </div>

          <style>{`
            @keyframes introIn {
              from { opacity: 0; transform: scale(0.94); }
              to   { opacity: 1; transform: scale(1); }
            }
          `}</style>
        </div>
      )}

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">

        {/* Background image */}
        <div className="absolute inset-0 z-0" data-aos="zoom-out" data-aos-duration="2000">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000"
            alt="Beauty Salon"
            className="w-full h-full object-cover scale-105"
            style={{ animation: 'slowZoom 14s ease-in-out infinite alternate' }}
          />
          {/* Layered overlays - FULLY RESTORED */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1535]/85 via-[#0A1535]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/60 via-transparent to-transparent" />
        </div>

        {/* Floating accent shapes - FULLY RESTORED */}
        <div className="absolute top-24 right-[8%] w-72 h-72 rounded-full bg-[#C4175A]/15 blur-3xl pointer-events-none z-0" />
        <div className="absolute bottom-16 right-[22%] w-48 h-48 rounded-full bg-white/5 blur-2xl pointer-events-none z-0" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-16">
          <div className="max-w-2xl">

            {/* Eyebrow */}
            <div 
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4175A] animate-pulse" />
              <span className="text-white/80 text-[11px] font-bold tracking-[0.2em] uppercase">Now Accepting New Clients</span>
            </div>

            {/* Headline */}
            <h1 
              className="text-[clamp(3rem,8vw,6rem)] font-black leading-[0.92] tracking-[-0.03em] text-white mb-6"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              SET<span className="text-[#C4175A]">.</span><br />
              <span className="font-light italic text-white/90">Beauty</span><br />
              <span className="text-[clamp(1.4rem,3.5vw,2.2rem)] font-medium tracking-normal text-white/70 not-italic">Studio</span>
            </h1>

            {/* Subtext */}
            <p 
              className="text-[clamp(1rem,2vw,1.2rem)] text-white/65 mb-10 max-w-md leading-relaxed font-light"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              Professional beauty & grooming services. Enhancing your natural beauty with premium care and luxury expertise.
            </p>

            {/* CTAs */}
            <div 
              className="flex  sm:flex-row gap-4 mb-14"
              data-aos="fade-up"
              data-aos-delay="800"
            >
              <Link to="/booking">
                <button className="inline-flex items-center gap-2 px-5 py-2 bg-[#C4175A] text-white font-bold text-[14px] rounded-full hover:bg-[#a8124d] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(196,23,90,0.45)] hover:shadow-[0_8px_32px_rgba(196,23,90,0.55)]">
                  Book Appointment
                  <ArrowRight size={16} />
                </button>
              </Link>
              <Link to="/services">
                <button className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md text-white font-semibold text-[14px] rounded-full border border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-300">
                  <Play size={14} fill="currentColor" />
                  View Services
                </button>
              </Link>
            </div>

            {/* Trust stats - FULLY RESTORED */}
            <div 
              className="flex  gap-6 sm:gap-8 font-light"
              data-aos="fade-in" 
            >
              {[
                { num: '500+', label: 'Happy Clients' },
                { num: '4.9★', label: 'Average Rating' },
                { num: '5+', label: 'Years Experience' },
              ].map(({ num, label }, index) => (
                <div key={label} data-aos="fade-up" data-aos-delay={1000 + (index * 100)}>
                  <p className="text-[1.6rem] font-black text-white leading-none tracking-tight">{num}</p>
                  <p className="text-[11px] text-white/45 font-medium uppercase tracking-widest mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fafafa] to-transparent z-10" />
        <style>{`
          @keyframes slowZoom {
            from { transform: scale(1.05); }
            to   { transform: scale(1.12); }
          }
        `}</style>
      </section>
     {/* ── 1. SERVICES ──────────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#0A1535] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4175A]/40 to-transparent" />
        {/* Restored Background Accents */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#C4175A]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/3 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div data-aos="fade-right">
              <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-3">What We Offer</span>
              <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-none tracking-tight">
                Our Premium<br />
                <span className="text-[#C4175A] font-light italic">Services</span>
              </h2>
            </div>
            <p className="text-[13px] text-white/45 max-w-xs leading-relaxed md:text-right" data-aos="fade-left">
              Discover luxury treatments designed to make you look and feel your absolute best.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            <div data-aos="fade-up" data-aos-delay="100">
              <ServiceCard
                title="Classic Lash Extensions"
                description="A timeless, natural look applying one extension to each natural lash for subtle, effortless enhancement."
                price="$120"
                duration="2 Hours"
                image={lashImg}
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="200">
              <ServiceCard
                title="Luxury Hair Braiding"
                description="Expert, protective styling including knotless braids, box braids, and twist extensions crafted with precision."
                price="From ₦10,000"
                duration="3–5 Hours"
                image={braidsImg}
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="300">
              <ServiceCard
                title="Hair Coloring"
                description="Custom color blending, balayage, and highlights tailored to your unique hair type and personal style."
                price="From ₦15,000"
                duration="2.5 Hours"
                image={colorImg}
              />
            </div>
          </div>

          <div className="mt-12 flex justify-center" data-aos="zoom-in">
            <Link to="/services">
              <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-white text-[13px] font-bold rounded-full border border-white/20 hover:border-[#C4175A] hover:bg-[#C4175A]/10 transition-all duration-300">
                Explore All Services <ArrowRight size={15} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. WHY SET BEAUTY ────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#0d1a2e] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C4175A]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center mb-16" data-aos="fade-down">
            <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-3">The SET Standard</span>
            <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-none tracking-tight">
              Why Clients <span className="text-[#C4175A] font-light italic">Choose Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                Icon: Star,
                title: 'Expert Specialists',
                desc: 'Our team consists of highly trained professionals with years of specialized experience in every service we offer.',
              },
              {
                Icon: ShieldCheck,
                title: 'Premium Products',
                desc: 'We use only high-end, cruelty-free professional products. Your skin and hair deserve nothing but the best.',
              },
              {
                Icon: Calendar,
                title: 'Easy Booking',
                desc: 'Our streamlined booking system makes securing your appointment seamless, fast and completely stress-free.',
              },
            ].map(({ Icon, title, desc }, index) => (
              <div 
                key={title} 
                className="group relative bg-white/4 border border-white/8 rounded-3xl p-8 hover:bg-white/6 hover:border-[#C4175A]/30 transition-all duration-500"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#C4175A]/15 flex items-center justify-center mb-6 group-hover:bg-[#C4175A]/25 transition-colors duration-300">
                  <Icon size={20} className="text-[#C4175A]" />
                </div>
                <h4 className="text-[16px] font-bold text-white mb-3">{title}</h4>
                <p className="text-[13px] text-white/45 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. SIGNATURE TREATMENT SPOTLIGHT ─────────────────── */}
      <section className="bg-[#111318] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
          {/* Image side */}
          <div className="relative min-h-[320px] lg:min-h-0 overflow-hidden" data-aos="fade-right">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200"
              alt="Signature Treatment"
              className="w-full h-full object-cover opacity-80"
            />
            {/* Restored Split-Screen Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#111318] hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent lg:hidden" />
          </div>

          {/* Text side */}
          <div className="flex items-center px-8 sm:px-12 lg:px-16 py-16 lg:py-20" data-aos="fade-left">
            <div className="max-w-lg">
              <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-4">Featured Service</span>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-black text-white leading-tight tracking-tight mb-6">
                The Ultimate<br />
                <span className="text-[#C4175A] font-light italic">Lash Experience</span>
              </h2>
              <p className="text-[14px] text-white/50 leading-relaxed mb-8">
                Our signature lash service goes beyond extensions. Every session includes a full consultation, custom mapping, and a premium aftercare kit — so your lashes look flawless from day one to fill.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  'Full lash consultation & mapping',
                  'Premium mink or silk extensions',
                  'Complimentary aftercare kit',
                  'Free 2-week check-in',
                ].map((item, index) => (
                  <li key={item} className="flex items-center gap-3 text-[13px] text-white/60" data-aos="fade-up" data-aos-delay={index * 100}>
                    <span className="w-5 h-5 rounded-full bg-[#C4175A]/20 flex items-center justify-center flex-shrink-0">
                      <Check size={11} className="text-[#C4175A]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/services">
                <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C4175A] text-white text-[13px] font-bold rounded-full hover:bg-[#a8124d] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(196,23,90,0.35)]">
                  View Full Details <ArrowRight size={15} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SHOP FAVORITES ────────────────────────────────── */}
      {/* <section className="py-24 sm:py-32 bg-[#0A1535] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#C4175A]/6 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div data-aos="fade-right">
              <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-3">Take the Studio Home</span>
              <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-none tracking-tight">
                Shop Our<br />
                <span className="text-[#C4175A] font-light italic">Favorites</span>
              </h2>
            </div>
            <Link to="/shop" data-aos="fade-left">
              <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-transparent text-white/60 text-[13px] font-semibold rounded-full border border-white/15 hover:border-[#C4175A] hover:text-white transition-all duration-300">
                View Full Shop <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            <div data-aos="zoom-in" data-aos-delay="100">
              <ProductCard
                name="Lash Cleanser Kit"
                price="$25.00"
                image="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800"
              />
            </div>
            <div data-aos="zoom-in" data-aos-delay="200">
              <ProductCard
                name="Hydrating Hair Oil"
                price="$32.00"
                image="https://images.unsplash.com/photo-1608248593842-835fe8bd3b9c?auto=format&fit=crop&q=80&w=800"
              />
            </div>
            <div data-aos="zoom-in" data-aos-delay="300">
              <ProductCard
                name="Edge Control Gel"
                price="$15.00"
                image="https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&q=80&w=800"
              />
            </div>
            <div data-aos="zoom-in" data-aos-delay="400">
              <ProductCard
                name="Cuticle Oil Pen"
                price="$12.00"
                image="https://images.unsplash.com/photo-1512496015851-a1c81591fbee?auto=format&fit=crop&q=80&w=800"
              />
            </div>
          </div>
        </div>
      </section> */}

      {/* ── 5. PAYMENT PLANS ─────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#0d1a2e] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[#C4175A]/6 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center mb-14" data-aos="fade-down">
            <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-3">Flexible Options</span>
            <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-none tracking-tight">
              Payment <span className="text-[#C4175A] font-light italic">Plans</span>
            </h2>
            <p className="text-[13px] text-white/40 max-w-sm mx-auto mt-4 leading-relaxed">
              Beauty shouldn't have to wait. Choose a plan that works for your budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {[
              { name: 'Pay in Full', price: '100%', note: 'at booking', perks: ['5% loyalty discount', 'Priority scheduling', 'Free aftercare kit'], featured: false },
              { name: 'Split in Two', price: '50/50', note: 'deposit + balance', perks: ['50% deposit to book', 'Balance due on day', 'Flexible rescheduling'], featured: true },
              { name: 'Monthly Plan', price: '3×', note: 'monthly payments', perks: ['Low monthly payments', 'No hidden fees', 'Cancel anytime'], featured: false },
            ].map((plan, index) => (
              <div
                key={plan.name}
                data-aos="fade-up"
                data-aos-delay={index * 150}
                className={`relative rounded-3xl p-8 border transition-all duration-300 ${
                  plan.featured
                    ? 'bg-[#C4175A] border-[#C4175A] shadow-[0_20px_60px_rgba(196,23,90,0.3)]'
                    : 'bg-white/4 border-white/8 hover:border-white/20'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-[#C4175A] text-[10px] font-black tracking-widest uppercase px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}
                <p className={`text-[12px] font-bold tracking-widest uppercase mb-2 ${plan.featured ? 'text-white/70' : 'text-white/35'}`}>{plan.name}</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[2.8rem] font-black leading-none tracking-tight text-white">{plan.price}</span>
                </div>
                <p className={`text-[12px] mb-8 ${plan.featured ? 'text-white/70' : 'text-white/35'}`}>{plan.note}</p>
                <ul className="space-y-3 mb-8">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-3 text-[13px]">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.featured ? 'bg-white/20' : 'bg-[#C4175A]/20'}`}>
                        <Check size={11} className={plan.featured ? 'text-white' : 'text-[#C4175A]'} />
                      </span>
                      <span className={plan.featured ? 'text-white/85' : 'text-white/50'}>{perk}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/payment-plans">
                  <button className={`w-full py-3 rounded-full text-[13px] font-bold transition-all duration-300 ${
                    plan.featured
                      ? 'bg-white text-[#C4175A] hover:bg-white/90'
                      : 'bg-transparent text-white border border-white/20 hover:border-[#C4175A] hover:bg-[#C4175A]/10'
                  }`}>
                    view all payment options
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TESTIMONIALS ──────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#111318] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C4175A]/4 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center mb-14" data-aos="fade-down">
            <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-3">Client Love</span>
            <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-none tracking-tight">
              What They're <span className="text-[#C4175A] font-light italic">Saying</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {[
              { quote: "SET Beauty completely transformed my look...", name: 'Amara Johnson', service: 'Lash Extensions' },
              { quote: "I've been to many studios but nothing compares...", name: 'Keisha Williams', service: 'Luxury Braiding' },
              { quote: "The color work is unmatched. She understood exactly...", name: 'Sofia Martinez', service: 'Signature Coloring' },
            ].map((t, index) => (
              <div key={t.name} data-aos="fade-up" data-aos-delay={index * 150} className="bg-white/4 border border-white/8 rounded-3xl p-8 hover:border-[#C4175A]/25 transition-all duration-400 group">
                <Quote size={24} className="text-[#C4175A]/50 mb-5" />
                <p className="text-[14px] text-white/60 leading-relaxed mb-8 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-white/8">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0A1535] to-[#C4175A] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px] font-bold">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-white">{t.name}</p>
                    <p className="text-[11px] text-[#C4175A]">{t.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. ABOUT SNAPSHOT ────────────────────────────────── */}
      <section className="bg-[#0A1535] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
          <div className="flex items-center px-8 sm:px-12 lg:px-16 py-16 lg:py-20 order-2 lg:order-1" data-aos="fade-right">
            <div className="max-w-lg">
              <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-4">Our Story</span>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-black text-white leading-tight tracking-tight mb-6">
                Beauty Built on<br />
                <span className="text-[#C4175A] font-light italic">Passion & Precision</span>
              </h2>
              <p className="text-[14px] text-white/50 leading-relaxed mb-10">
                SET Beauty Studio was founded on one belief — every client deserves to feel extraordinary.
              </p>
              <Link to="/about">
                <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-white text-[13px] font-bold rounded-full border border-white/20">
                  Our Full Story <ArrowRight size={15} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:min-h-0 overflow-hidden order-1 lg:order-2" data-aos="fade-left">
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1200"
              alt="About SET Beauty"
              className="w-full h-full object-cover opacity-70"
            />
            {/* Restored Overlay */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0A1535] hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A1535] lg:hidden" />
          </div>
        </div>
      </section>
       
      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#0A1535] relative overflow-hidden" data-aos="fade-up">
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center mb-14">
            <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-3">Got Questions?</span>
            <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-none tracking-tight">
              Frequently Asked <span className="text-[#C4175A] font-light italic">Questions</span>
            </h2>
          </div>
          <FAQList />
        </div>
      </section>

      {/* ── LOCATION ─────────────────────────────────────────── */}
      <LocationSection />

      {/* ── 8. BOOKING CTA ──────────────────────────────────── */}
      <section className="py-24 sm:py-28 bg-[#0d1a2e] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4175A]/50 to-transparent" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#C4175A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/3 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 text-center" data-aos="zoom-in-up">
          <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-4">Ready to Glow?</span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black text-white leading-tight tracking-tight mb-10">
            Book Your Appointment<br />
            <span className="font-light italic text-white/50">Today</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <button className="inline-flex items-center gap-2 px-9 py-4 bg-[#C4175A] text-white font-bold text-[14px] rounded-full hover:bg-[#a8124d] transition-all duration-300 shadow-[0_4px_24px_rgba(196,23,90,0.4)]">
                Book Now <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}