import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import ProductCard from '../components/ProductCard';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Star, ShieldCheck, ArrowRight, ArrowUpRight, Play, Check, Quote , ArrowLeft } from 'lucide-react';
import FAQList from '../components/FAQList';
import { LocationSection } from '../components/Location';
import lashImg from "../assets/lash-image.png";
import braidsImg from "../assets/braid-image.png";
import colorImg from "../assets/haircolor-image.png";
import logo from "../assets/logo.png";
import tresses from "../assets/tresses.png";
function TressesArcCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const products = [
    { id: 1, name: "Body Wave", description: "Soft, flowing waves with a luxurious natural movement and effortless finish.", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=85&w=900" },
    { id: 2, name: "Deep Wave", description: "Defined waves with beautiful texture, volume and a naturally glamorous appearance.", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=85&w=900" },
    { id: 3, name: "Silky Straight", description: "Smooth, sleek and timeless hair created for an effortlessly polished look.", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=85&w=900" },
    { id: 4, name: "Water Wave", description: "Lightweight flowing texture with soft movement that catches the light beautifully.", image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=85&w=900" },
    { id: 5, name: "Loose Wave", description: "Relaxed, elegant waves designed for a soft and sophisticated everyday finish.", image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=85&w=900" },
  ];

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % products.length);
  };

  const goPrevious = () => {
    setActiveIndex((current) => (current - 1 + products.length) % products.length);
  };

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minimumSwipeDistance = 45;
    if (distance > minimumSwipeDistance) goNext();
    if (distance < -minimumSwipeDistance) goPrevious();
  };

  const getRelativePosition = (index) => {
    let difference = index - activeIndex;
    if (difference > Math.floor(products.length / 2)) difference -= products.length;
    if (difference < -Math.floor(products.length / 2)) difference += products.length;
    return difference;
  };

  const getProductStyle = (position) => {
    const positions = {
      "-2": { x: "-78%", y: "92px", scale: 0.68, opacity: 0.38, rotate: "-9deg", blur: "1px", zIndex: 10 },
      "-1": { x: "-39%", y: "30px", scale: 0.84, opacity: 0.72, rotate: "-5deg", blur: "0px", zIndex: 20 },
      "0": { x: "0%", y: "-18px", scale: 1, opacity: 1, rotate: "0deg", blur: "0px", zIndex: 40 },
      "1": { x: "39%", y: "30px", scale: 0.84, opacity: 0.72, rotate: "5deg", blur: "0px", zIndex: 20 },
      "2": { x: "78%", y: "92px", scale: 0.68, opacity: 0.38, rotate: "9deg", blur: "1px", zIndex: 10 },
    };
    return positions[position] || positions["2"];
  };

  return (
    <div className="mt-14 sm:mt-20">
      <div
        className="relative h-[330px] sm:h-[390px] lg:h-[430px] w-full overflow-hidden touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[360px] h-[180px] sm:h-[240px] rounded-full bg-[#315FB5]/10 blur-[70px] pointer-events-none" />
        <div className="absolute left-1/2 top-[48%] -translate-x-1/2 w-[70%] h-[1px] bg-gradient-to-r from-transparent via-[#315FB5]/15 to-transparent" />

        {products.map((product, index) => {
          const position = getRelativePosition(index);
          const style = getProductStyle(position);
          const isActive = position === 0;

          return (
            <button
              key={product.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`absolute left-1/2 top-[38px] w-[145px] sm:w-[190px] lg:w-[235px] aspect-[0.78] rounded-[28px] sm:rounded-[34px] overflow-hidden border transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4175A]/50 ${
                isActive
                  ? "border-white shadow-[0_25px_70px_rgba(10,21,53,0.24)]"
                  : "border-white/60 shadow-[0_15px_40px_rgba(10,21,53,0.10)]"
              }`}
              style={{
                transform: `translateX(-50%) translateX(${style.x}) translateY(${style.y}) scale(${style.scale}) rotate(${style.rotate})`,
                opacity: style.opacity,
                filter: `blur(${style.blur})`,
                zIndex: style.zIndex,
              }}
              aria-label={`View ${product.name}`}
            >
              <img
                src={product.image}
                alt={product.name}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1000ms] ${isActive ? "scale-105" : "scale-100"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/55 via-transparent to-white/5" />

              {isActive && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md px-3 py-1.5 shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4175A] animate-pulse" />
                    <span className="text-[8px] font-black uppercase tracking-[0.18em] text-[#0A1535]">Featured</span>
                  </span>
                </div>
              )}

              <div className="absolute bottom-4 left-4">
                <span className="text-[9px] font-bold tracking-[0.2em] text-white/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </button>
          );
        })}

        <button
          type="button"
          onClick={goPrevious}
          aria-label="Previous hair"
          className="hidden sm:flex absolute left-2 lg:left-8 top-1/2 -translate-y-1/2 w-11 h-11 lg:w-12 lg:h-12 rounded-full items-center justify-center bg-white/75 backdrop-blur-xl border border-white text-[#0A1535] shadow-[0_10px_30px_rgba(10,21,53,0.12)] hover:bg-[#0A1535] hover:text-white hover:-translate-y-[calc(50%+2px)] transition-all duration-300 z-50"
        >
          <ArrowLeft size={17} />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next hair"
          className="hidden sm:flex absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 w-11 h-11 lg:w-12 lg:h-12 rounded-full items-center justify-center bg-white/75 backdrop-blur-xl border border-white text-[#0A1535] shadow-[0_10px_30px_rgba(10,21,53,0.12)] hover:bg-[#0A1535] hover:text-white hover:-translate-y-[calc(50%+2px)] transition-all duration-300 z-50"
        >
          <ArrowRight size={17} />
        </button>
      </div>

      <div className="relative z-50 mx-auto -mt-2 sm:-mt-4 max-w-xl text-center px-5" key={products[activeIndex].id} data-aos="fade-up">
        <div className="flex justify-center mb-3">
          <span className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#315FB5] to-[#C4175A]" />
        </div>
        <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#315FB5]/70">TressesBySET Collection</span>
        <h3 className="mt-2 text-[clamp(1.6rem,4vw,2.4rem)] font-black tracking-[-0.04em] text-[#0A1535]">
          {products[activeIndex].name}
        </h3>
        <p className="mt-3 mx-auto max-w-md text-[12px] sm:text-[13px] leading-relaxed text-[#0A1535]/50">
          {products[activeIndex].description}
        </p>
        <Link
          to="/products"
          className="group inline-flex items-center gap-2 mt-5 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#0A1535] hover:text-[#C4175A] transition-colors duration-300"
        >
          View This Hair
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="flex sm:hidden justify-center items-center gap-3 mt-7">
        <ArrowLeft size={12} className="text-[#0A1535]/30" />
        <div className="flex items-center gap-1.5">
          {products.map((product, index) => (
            <button
              key={product.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to ${product.name}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === activeIndex ? "w-6 bg-[#C4175A]" : "w-1.5 bg-[#0A1535]/15"
              }`}
            />
          ))}
        </div>
        <ArrowRight size={12} className="text-[#0A1535]/30" />
      </div>

      <div className="hidden sm:flex justify-center items-center gap-4 mt-8">
        <span className="text-[9px] font-bold tracking-[0.2em] text-[#0A1535]/30">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
        <div className="w-24 h-px bg-[#0A1535]/10 relative overflow-hidden">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#315FB5] to-[#C4175A] transition-all duration-500"
            style={{ width: `${((activeIndex + 1) / products.length) * 100}%` }}
          />
        </div>
        <span className="text-[9px] font-bold tracking-[0.2em] text-[#0A1535]/30">
          {String(products.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

export default function Home() {
 const [showIntro, setShowIntro] = useState(() => {
  return sessionStorage.getItem('setIntroShown') !== 'true';
});

const [introFading, setIntroFading] = useState(false);
const [showBookingPopup, setShowBookingPopup] = useState(false);

const navigate = useNavigate();

useEffect(() => {
  // If the intro has already been shown during this session,
  // don't run the intro animation again.
  if (!showIntro) return;

  document.body.style.overflow = 'hidden';

  const fadeTimer = setTimeout(() => {
    setIntroFading(true);
  }, 5000);

  const removeTimer = setTimeout(() => {
    setShowIntro(false);
    sessionStorage.setItem('setIntroShown', 'true');
    document.body.style.overflow = '';
  }, 6800);

  return () => {
    clearTimeout(fadeTimer);
    clearTimeout(removeTimer);
    document.body.style.overflow = '';
  };
}, [showIntro]);
  return (
    <Layout>
      {/* ── INTRO ─────────────────────────────────────────────── */}
      {showIntro && (
        <div
          className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#FAF9F7] overflow-hidden transition-opacity duration-[1800ms] ease-in-out ${
            introFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="absolute top-1/4 -left-32 w-72 h-72 rounded-full bg-[#0A1535]/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-[#C4175A]/6 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center px-6 text-center animate-[introIn_1800ms_cubic-bezier(0.22,1,0.36,1)_forwards]">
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
              0% { opacity: 0; transform: scale(0.96); filter: blur(6px); }
              45% { opacity: 0.45; transform: scale(0.985); filter: blur(3px); }
              75% { opacity: 0.82; transform: scale(0.997); filter: blur(1px); }
              100% { opacity: 1; transform: scale(1); filter: blur(0); }
            }
          `}</style>
        </div>
      )}

      {/* ── SINGLE BOOKING POPUP (only one exists) ───────────── */}
      {showBookingPopup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-5">
          <div
            className="absolute inset-0 bg-[#0A1128]/60 backdrop-blur-md"
            onClick={() => setShowBookingPopup(false)}
          />

          <div className="relative w-full max-w-md bg-[#FAF9F7] rounded-[28px] p-8 sm:p-10 text-center shadow-[0_30px_100px_rgba(10,17,40,0.3)] animate-[popupIn_0.45s_ease-out]">
            <button
              onClick={() => setShowBookingPopup(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-[#0A1128]/50 hover:text-[#0A1128] hover:bg-[#0A1128]/5 transition-all"
            >
              ×
            </button>

            <div className="mx-auto mb-6 w-12 h-[2px] bg-[#C4175A]" />

            <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1128] tracking-tight">
              Almost there.
            </h3>

            <p className="mt-4 text-[15px] leading-7 text-[#0A1128]/60 max-w-sm mx-auto">
              Sign in to your existing account to book your appointment
              and continue your beauty experience with us.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-8 inline-flex items-center gap-3 text-[#C4175A] font-bold text-[15px] group"
            >
              <span>Get Started</span>
              <ArrowRight
                size={22}
                strokeWidth={3}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </button>

            <style>{`
              @keyframes popupIn {
                from { opacity: 0; transform: translateY(20px) scale(0.96); }
                to { opacity: 1; transform: translateY(0) scale(1); }
              }
            `}</style>
          </div>
        </div>
      )}
   <section className="relative min-h-[92vh] flex items-center overflow-hidden">
  <div
    className="absolute inset-0 z-0 m-0 border-t-0"
    data-aos="zoom-out"
    data-aos-duration="2000"
  >
    <img
      src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000"
      alt="Beauty Salon"
      className="w-full h-full object-cover scale-105"
      style={{ animation: "slowZoom 14s ease-in-out infinite alternate" }}
    />

    {/* Existing horizontal dark overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-[#0A1535]/85 via-[#0A1535]/55 to-transparent" />

    {/* Existing bottom treatment — UNCHANGED */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1535]/60 via-transparent to-transparent" />

    {/* TOP BLEND INTO NAVBAR */}
    <div
      className="
        absolute top-0 left-0 right-0
        h-48 sm:h-56 lg:h-64
        bg-gradient-to-b
        from-[#021635]
        via-[#0A1535]/90
        via-[#0A1535]/65
        to-transparent
      "
    />

    {/* Extra soft transition directly underneath the navbar */}
    <div
      className="
        absolute top-0 left-0 right-0
        h-28
        bg-gradient-to-b
        from-[#021635]
        to-transparent
        pointer-events-none
      "
    />
  </div>

  <div className="absolute top-24 right-[8%] w-72 h-72 rounded-full bg-[#C4175A]/15 blur-3xl pointer-events-none z-0" />

  <div className="absolute bottom-16 right-[22%] w-48 h-48 rounded-full bg-white/5 blur-2xl pointer-events-none z-0" />

  <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-16">
    <div className="max-w-2xl">

      <div
        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8"
        data-aos="fade-down"
        data-aos-delay="200"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#C4175A] animate-pulse" />

        <span className="text-white/80 text-[11px] font-bold tracking-[0.2em] uppercase">
          Now Accepting New Clients
        </span>
      </div>

      <h1
        className="text-[clamp(3rem,8vw,6rem)] font-black leading-[0.92] tracking-[-0.03em] text-white mb-6"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        SET<span className="text-[#C4175A]">.</span>
        <br />

        <span className="font-light italic text-white/90">
          Beauty
        </span>
        <br />

        <span className="text-[clamp(1.4rem,3.5vw,2.2rem)] font-medium tracking-normal text-white/70 not-italic">
          Studio
        </span>
      </h1>

      <p
        className="text-[clamp(1rem,2vw,1.2rem)] text-white/65 mb-10 max-w-md leading-relaxed font-light"
        data-aos="fade-up"
        data-aos-delay="600"
      >
        Professional beauty & grooming services. Enhancing your natural beauty with premium care and luxury expertise.
      </p>

      {/* BUTTONS — UNCHANGED */}
      <div
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-14 w-full"
        data-aos="fade-up"
        data-aos-delay="800"
      >
        {/* BOOK APPOINTMENT */}
        <button
          onClick={() => setShowBookingPopup(true)}
          className="
            group relative overflow-hidden
            inline-flex items-center justify-center gap-2
            w-full sm:w-auto
            min-h-[48px] sm:min-h-[50px]
            px-6 sm:px-7
            py-3 sm:py-3
            rounded-full
            text-white font-extrabold text-[13px] sm:text-[14px]
            tracking-wide
            whitespace-nowrap
            border border-white/10
            shadow-[0_10px_35px_rgba(196,23,90,0.35)]
            transition-all duration-500 ease-out
            hover:-translate-y-1
            hover:shadow-[0_16px_45px_rgba(196,23,90,0.48)]
            active:scale-[0.97]
          "
        >
          <span
            className="
              absolute inset-0
              bg-gradient-to-r
              from-[#0A1535]
              via-[#173B78]
              via-[#315FB5]
              to-[#C4175A]
              bg-[length:250%_100%]
              animate-[heroButtonGradient_4s_ease_infinite]
            "
          />

          <span
            className="
              absolute inset-y-0 left-0
              w-[45%]
              -skew-x-12
              bg-gradient-to-r
              from-transparent
              via-white/25
              to-transparent
              translate-x-[-180%]
              group-hover:animate-[heroButtonShine_1.2s_ease-out]
            "
          />

          <span
            className="
              absolute inset-0
              rounded-full
              bg-gradient-to-r
              from-[#0A1535]/20
              via-transparent
              to-[#C4175A]/25
              opacity-80
            "
          />

          <span className="relative z-10 flex items-center justify-center gap-2">
            Book Appointment

            <ArrowRight
              size={16}
              strokeWidth={2.5}
              className="transition-transform duration-500 group-hover:translate-x-1"
            />
          </span>
        </button>

        {/* VIEW SERVICES */}
        <Link
          to="/services"
          className="w-full sm:w-auto"
        >
          <button
            className="
              group relative overflow-hidden
              inline-flex items-center justify-center gap-2
              w-full sm:w-auto
              min-h-[48px] sm:min-h-[50px]
              px-6 sm:px-7
              py-3 sm:py-3
              rounded-full
              text-[#0A1535]
              font-extrabold text-[13px] sm:text-[14px]
              tracking-wide
              whitespace-nowrap
              border border-white/70
              bg-gradient-to-r
              from-white
              via-[#F4F8FF]
              to-[#DCE9FF]
              backdrop-blur-xl
              shadow-[0_10px_30px_rgba(5,20,50,0.22)]
              transition-all duration-500 ease-out
              hover:-translate-y-1
              hover:shadow-[0_16px_40px_rgba(10,21,53,0.32)]
              active:scale-[0.97]
            "
          >
            <span
              className="
                absolute inset-0
                bg-gradient-to-r
                from-white
                via-[#DDEAFF]
                to-[#F7D9E6]
                opacity-0
                transition-opacity duration-500
                group-hover:opacity-100
              "
            />

            <span
              className="
                absolute inset-y-0 left-0
                w-[45%]
                -skew-x-12
                bg-gradient-to-r
                from-transparent
                via-white
                to-transparent
                translate-x-[-180%]
                group-hover:animate-[heroButtonShine_1.2s_ease-out]
              "
            />

            <span
              className="
                absolute inset-0
                rounded-full
                ring-1 ring-inset
                ring-[#0A1535]/10
                group-hover:ring-[#C4175A]/30
                transition-all duration-500
              "
            />

            <span className="relative z-10 flex items-center justify-center gap-2">
              <Play
                size={14}
                fill="currentColor"
                strokeWidth={2}
                className="transition-transform duration-500 group-hover:scale-110"
              />

              View Services
            </span>
          </button>
        </Link>
      </div>

      <style>{`
        @keyframes heroButtonGradient {
          0% {
            background-position: 0% 50%;
          }

          50% {
            background-position: 100% 50%;
          }

          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes heroButtonShine {
          0% {
            transform: translateX(-180%) skewX(-12deg);
          }

          100% {
            transform: translateX(420%) skewX(-12deg);
          }
        }
      `}</style>

      <div
        className="flex gap-6 sm:gap-8 font-light"
        data-aos="fade-in"
      >
        {[
          { num: "500+", label: "Happy Clients" },
          { num: "4.9★", label: "Average Rating" },
          { num: "5+", label: "Years Experience" },
        ].map(({ num, label }) => (
          <div key={label} data-aos="fade-up">
            <p className="text-[1.6rem] font-black text-white leading-none tracking-tight">
              {num}
            </p>

            <p className="text-[11px] text-white/45 font-medium uppercase tracking-widest mt-1">
              {label}
            </p>
          </div>
        ))}
      </div>

    </div>
  </div>

  {/* BOTTOM OF HERO — COMPLETELY UNCHANGED */}
  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fafafa] to-transparent z-10" />

  <style>{`
    @keyframes slowZoom {
      from {
        transform: scale(1.05);
      }

      to {
        transform: scale(1.12);
      }
    }
  `}</style>
</section>
     {/* ── SERVICES ─────────────────────────────────────────── */}
<section className="relative overflow-hidden bg-[#0A1535] py-24 sm:py-32">

  {/* Soft atmospheric background */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -top-48 -right-48 h-[500px] w-[500px] rounded-full bg-[#315FB5]/10 blur-[120px]" />
    <div className="absolute top-[35%] -left-48 h-[450px] w-[450px] rounded-full bg-[#C4175A]/7 blur-[120px]" />
    <div className="absolute -bottom-56 right-[20%] h-[500px] w-[500px] rounded-full bg-[#315FB5]/8 blur-[130px]" />

    {/* Soft top transition */}
    <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A1535] to-transparent" />

    {/* Oversized editorial typography */}
    <div className="absolute -top-4 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[clamp(6rem,18vw,16rem)] font-black tracking-[-0.08em] text-white/[0.018]">
      SERVICES
    </div>
  </div>

  <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

    {/* ── SECTION HEADER ─────────────────────────────── */}
    <div
      className="mb-14 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between"
    >

      <div data-aos="fade-right">

        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-[#C4175A] to-[#315FB5]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C4175A]">
            What We Offer
          </span>
        </div>

        <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-[0.9] tracking-[-0.045em] text-white">
          Our Premium
          <br />
          <span className="bg-gradient-to-r from-[#C4175A] via-[#D87A9E] to-[#7FA6E8] bg-clip-text font-light italic text-transparent">
            Services
          </span>
        </h2>

      </div>

      <div
        className="max-w-sm md:pb-1 md:text-right"
        data-aos="fade-left"
      >
        <div className="mb-3 flex items-center gap-3 md:justify-end">
          <span className="text-[9px] font-bold tracking-[0.25em] text-white/30">
            CURATED BEAUTY
          </span>

          <span className="h-px w-10 bg-white/10" />

          <span className="text-[10px] font-bold text-[#C4175A]">
            01 — 03
          </span>
        </div>

        <p className="text-[13px] font-light leading-relaxed text-white/45">
          Discover carefully crafted beauty experiences designed
          around your style, confidence, and individuality.
        </p>
      </div>

    </div>


    {/* ═══════════════════════════════════════════════════
        DESKTOP SERVICES
    ═══════════════════════════════════════════════════ */}
    <div className="hidden md:block">

      <div className="grid grid-cols-12 items-start gap-5 lg:gap-7">

        {/* ── SERVICE 01 ─────────────────────────────── */}
        <div
          className="col-span-5 pt-8"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="group relative">

            {/* Number */}
            <div className="absolute -top-5 left-5 z-20 flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.2em] text-white/50">
                01
              </span>

              <span className="h-px w-8 bg-gradient-to-r from-[#C4175A] to-transparent" />
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.025] p-2 shadow-[0_25px_80px_rgba(0,0,0,0.18)] transition-all duration-700 group-hover:-translate-y-2 group-hover:border-[#C4175A]/20 group-hover:shadow-[0_35px_100px_rgba(0,0,0,0.3)]">

              <div className="overflow-hidden rounded-[24px]">
                <ServiceCard
                  title="Classic Lash Extensions"
                  description="A timeless, natural look applying one extension to each natural lash for subtle, effortless enhancement."
                  price="₦20,000"
                  duration="2 Hours"
                  image={lashImg}
                />
              </div>

              {/* Soft gradient wash */}
              <div className="pointer-events-none absolute inset-2 rounded-[24px] bg-gradient-to-t from-[#0A1535]/20 via-transparent to-white/[0.03] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>

          </div>
        </div>


        {/* ── SERVICE 02 ─────────────────────────────── */}
        <div
          className="col-span-4"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="group relative">

            <div className="absolute -top-5 left-5 z-20 flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.2em] text-white/50">
                02
              </span>

              <span className="h-px w-8 bg-gradient-to-r from-[#315FB5] to-transparent" />
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.025] p-2 shadow-[0_25px_80px_rgba(0,0,0,0.18)] transition-all duration-700 group-hover:-translate-y-2 group-hover:border-[#315FB5]/25 group-hover:shadow-[0_35px_100px_rgba(0,0,0,0.3)]">

              <div className="overflow-hidden rounded-[24px]">
                <ServiceCard
                  title="Hair Braiding"
                  description="Expert, protective styling including knotless braids, box braids, and twist extensions crafted with precision."
                  price="From ₦18,000"
                  duration="3–5 Hours"
                  image={braidsImg}
                />
              </div>

              <div className="pointer-events-none absolute inset-2 rounded-[24px] bg-gradient-to-t from-[#102A5C]/20 via-transparent to-white/[0.03] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>

          </div>
        </div>


        {/* ── SERVICE 03 ─────────────────────────────── */}
        <div
          className="col-span-3 pt-16"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="group relative">

            <div className="absolute -top-5 left-5 z-20 flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.2em] text-white/50">
                03
              </span>

              <span className="h-px w-8 bg-gradient-to-r from-[#C4175A] to-transparent" />
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.025] p-2 shadow-[0_25px_80px_rgba(0,0,0,0.18)] transition-all duration-700 group-hover:-translate-y-2 group-hover:border-[#C4175A]/20 group-hover:shadow-[0_35px_100px_rgba(0,0,0,0.3)]">

              <div className="overflow-hidden rounded-[24px]">
                <ServiceCard
                  title="360 Installation"
                  description="Custom color blending, balayage, and highlights tailored to your unique hair type and personal style."
                  price="From ₦73,000"
                  duration="2.5 Hours"
                  image={colorImg}
                />
              </div>

              <div className="pointer-events-none absolute inset-2 rounded-[24px] bg-gradient-to-t from-[#C4175A]/10 via-transparent to-white/[0.03] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>

          </div>
        </div>

      </div>

    </div>


    {/* ═══════════════════════════════════════════════════
        MOBILE SERVICES CAROUSEL
    ═══════════════════════════════════════════════════ */}
    <div className="md:hidden">

      <div
        className="relative"
        data-aos="fade-up"
      >

        {/* Mobile horizontal scroll */}
        <div
          id="mobile-services-carousel"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >

          {/* ── MOBILE 01 ────────────────────────────── */}
          <div className="w-[88vw] max-w-[420px] flex-none snap-center">
            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.035] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.2)]">

              <div className="overflow-hidden rounded-[24px]">
                <ServiceCard
                  title="Classic Lash Extensions"
                  description="A timeless, natural look applying one extension to each natural lash for subtle, effortless enhancement."
                  price="₦20,000"
                  duration="2 Hours"
                  image={lashImg}
                />
              </div>

              <div className="pointer-events-none absolute inset-x-2 bottom-2 h-32 rounded-b-[24px] bg-gradient-to-t from-[#0A1535]/30 to-transparent" />
            </div>
          </div>


          {/* ── MOBILE 02 ────────────────────────────── */}
          <div className="w-[88vw] max-w-[420px] flex-none snap-center">
            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.035] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.2)]">

              <div className="overflow-hidden rounded-[24px]">
                <ServiceCard
                  title="Hair Braiding"
                  description="Expert, protective styling including knotless braids, box braids, and twist extensions crafted with precision."
                  price="From ₦18,000"
                  duration="3–5 Hours"
                  image={braidsImg}
                />
              </div>

              <div className="pointer-events-none absolute inset-x-2 bottom-2 h-32 rounded-b-[24px] bg-gradient-to-t from-[#102A5C]/30 to-transparent" />
            </div>
          </div>


          {/* ── MOBILE 03 ────────────────────────────── */}
          <div className="w-[88vw] max-w-[420px] flex-none snap-center">
            <div className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-white/[0.035] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.2)]">

              <div className="overflow-hidden rounded-[24px]">
                <ServiceCard
                  title="360 Installation"
                  description="Custom color blending, balayage, and highlights tailored to your unique hair type and personal style."
                  price="From ₦73,000"
                  duration="2.5 Hours"
                  image={colorImg}
                />
              </div>

              <div className="pointer-events-none absolute inset-x-2 bottom-2 h-32 rounded-b-[24px] bg-gradient-to-t from-[#C4175A]/10 to-transparent" />
            </div>
          </div>

        </div>


        {/* ── MOBILE CONTROLS ─────────────────────────── */}
        <div className="mt-5 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.18em] text-white/30">
              SWIPE
            </span>

            <span className="h-px w-8 bg-white/10" />

            <span className="text-[10px] font-bold text-[#C4175A]">
              01 / 03
            </span>
          </div>


          <div className="flex items-center gap-2">

            <button
              type="button"
              aria-label="Previous service"
              onClick={() => {
                const carousel = document.getElementById(
                  "mobile-services-carousel"
                );

                carousel?.scrollBy({
                  left: -(carousel?.clientWidth || 300),
                  behavior: "smooth",
                });
              }}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white active:scale-95"
            >
              <ArrowRight
                size={16}
                className="rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5"
              />
            </button>


            <button
              type="button"
              aria-label="Next service"
              onClick={() => {
                const carousel = document.getElementById(
                  "mobile-services-carousel"
                );

                carousel?.scrollBy({
                  left: carousel?.clientWidth || 300,
                  behavior: "smooth",
                });
              }}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#173B78]/70 to-[#C4175A]/60 text-white shadow-[0_8px_25px_rgba(196,23,90,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(196,23,90,0.2)] active:scale-95"
            >
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </button>

          </div>

        </div>

      </div>

    </div>


    {/* ── EXPLORE BUTTON ─────────────────────────────── */}
    <div
      className="mt-14 flex justify-center sm:mt-16"
      data-aos="zoom-in"
    >
      <Link to="/services">

        <button
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/10 bg-gradient-to-r from-white/[0.04] via-[#173B78]/30 to-[#C4175A]/10 px-7 py-3.5 text-[12px] font-bold tracking-wide text-white shadow-[0_12px_35px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#C4175A]/30 hover:shadow-[0_18px_45px_rgba(196,23,90,0.16)]"
        >

          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

          <span className="relative z-10">
            Explore All Services
          </span>

          <ArrowRight
            size={15}
            className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
          />

        </button>

      </Link>
    </div>

  </div>
</section>
  {/* ── TRESSES BY SET ───────────────────────────────────────── */}
<section
  className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
  style={{
    background:
      "linear-gradient(180deg, #0A1535 0%, #172653 32%, #304C82 64%, #E7DDE3 100%)",
  }}
>
  {/* Soft ambient background glows, tuned to the palette */}
  <div className="absolute -top-40 -left-40 w-[460px] h-[460px] rounded-full bg-[#304C82]/25 blur-[110px] pointer-events-none" />
  <div className="absolute top-1/4 -right-40 w-[420px] h-[420px] rounded-full bg-[#172653]/40 blur-[120px] pointer-events-none" />
  <div className="absolute -bottom-40 left-1/3 w-[560px] h-[340px] rounded-full bg-[#E7DDE3]/40 blur-[110px] pointer-events-none" />
  <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] rounded-full bg-[#E7DDE3]/15 blur-[90px] pointer-events-none" />

  {/* Fine grain / sheen overlay for depth */}
  <div className="absolute inset-0 bg-gradient-to-t from-white/[0.02] via-transparent to-white/[0.04] pointer-events-none" />

  {/* Decorative curved atmosphere rings */}
  <div className="absolute left-1/2 top-[260px] -translate-x-1/2 w-[92%] max-w-[1200px] h-[330px] rounded-[50%] border border-white/[0.07] pointer-events-none" />
  <div className="absolute left-1/2 top-[285px] -translate-x-1/2 w-[78%] max-w-[1000px] h-[270px] rounded-[50%] border border-[#E7DDE3]/[0.10] pointer-events-none" />

  <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

    {/* ── BRAND HEADER ── */}
    <div
      className="flex flex-col items-center text-center"
      data-aos="fade-up"
    >
      <div className="relative mb-5">
        <div className="absolute inset-0 bg-[#E7DDE3]/20 blur-2xl scale-125" />

        <img
          src={tresses}
          alt="TressesBySET"
          className="relative w-[150px] sm:w-[175px] lg:w-[195px] h-auto object-contain"
        />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E7DDE3]/60" />
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.32em] text-[#E7DDE3]">
          The Tresses Collection
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E7DDE3]/60" />
      </div>

      <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-[-0.04em] text-white leading-[0.95]">
        Hair that becomes
        <br />
        <span className="font-light italic bg-gradient-to-r from-[#E7DDE3] via-white to-[#E7DDE3] bg-clip-text text-transparent">
          your signature.
        </span>
      </h2>

      <p className="mt-5 max-w-md text-[13px] sm:text-[14px] leading-relaxed text-white/60">
        Carefully selected tresses designed to complement your style,
        elevate your look, and move beautifully with you.
      </p>
    </div>


    {/* ── CURVED PRODUCT SHOWCASE ── */}
    <TressesArcCarousel />


    {/* ── MAIN SHOP CTA ── */}
    <div
      className="flex justify-center mt-12 sm:mt-14"
      data-aos="fade-up"
    >
      <Link
        to="/products"
        className="
          group relative inline-flex items-center justify-center gap-3
          overflow-hidden
          px-7 sm:px-9
          py-3.5 sm:py-4
          rounded-full
          text-white
          text-[12px] sm:text-[13px]
          font-extrabold
          tracking-wide
          border border-white/15
          shadow-[0_15px_45px_rgba(10,21,53,0.35)]
          transition-all duration-500
          hover:-translate-y-1
          hover:shadow-[0_22px_55px_rgba(10,21,53,0.45)]
        "
        style={{
          background: "linear-gradient(90deg, #0A1535 0%, #172653 45%, #304C82 100%)",
        }}
      >
        <span className="absolute inset-0 bg-gradient-to-r from-[#304C82] via-[#172653] to-[#0A1535] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <span className="absolute inset-y-0 left-0 w-[45%] -skew-x-12 bg-gradient-to-r from-transparent via-[#E7DDE3]/25 to-transparent -translate-x-[180%] group-hover:animate-[heroButtonShine_1.2s_ease-out]" />

        <span className="relative z-10">
          Explore TressesBySET
        </span>

        <ArrowRight
          size={16}
          className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
        />
      </Link>
    </div>

  </div>
</section>
      {/* ── WHY SET BEAUTY ───────────────────────────────────── */}
    {/* ── WHY SET BEAUTY ───────────────────────────────────────── */}
<section className="py-24 sm:py-32 bg-[#0d1a2e] relative overflow-hidden">
  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C4175A]/5 rounded-full blur-3xl pointer-events-none" />

  <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
    <div className="text-center mb-20 sm:mb-24" data-aos="fade-down">
      <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-[#C4175A] mb-3">The SET Standard</span>
      <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-none tracking-tight">
        Why Clients <span className="text-[#C4175A] font-light italic">Choose Us</span>
      </h2>
    </div>

    {/* ── THREADED STRAND ── */}
    <div className="relative">

      {/* Center spine — desktop only */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C4175A]/40 to-transparent" />

      {/* Left spine — mobile only */}
      <div className="md:hidden absolute left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#C4175A]/40 to-transparent" />

      <div className="flex flex-col gap-14 md:gap-4">
        {[
          { Icon: Star, title: 'Expert specialists', desc: 'Our team consists of highly trained professionals with years of specialized experience in every service we offer.' },
          { Icon: ShieldCheck, title: 'Premium products', desc: 'We use only high-end, cruelty-free professional products. Your skin and hair deserve nothing but the best.' },
          { Icon: Calendar, title: 'Easy booking', desc: 'Our streamlined booking system makes securing your appointment seamless, fast and completely stress-free.' },
        ].map(({ Icon, title, desc }, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={title}
              className={`relative flex items-center gap-6 md:gap-0 ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              data-aos={isEven ? 'fade-right' : 'fade-left'}
              data-aos-delay={index * 120}
            >
              {/* Node on the spine */}
              <div className="absolute left-[23px] md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-3 h-3 rounded-full bg-[#C4175A] shadow-[0_0_0_4px_rgba(196,23,90,0.15),0_0_20px_rgba(196,23,90,0.5)]" />

              {/* Content block */}
              <div className={`group relative w-full md:w-1/2 ${isEven ? 'md:pr-14 md:text-right' : 'md:pl-14 md:text-left'} pl-16 md:pl-0`}>

                {/* Ghost numeral */}
                <span
                  className={`pointer-events-none select-none absolute -top-8 md:-top-10 text-[5rem] sm:text-[6rem] font-black text-white/[0.04] leading-none ${
                    isEven ? 'md:right-2' : 'md:left-2'
                  } left-10`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className={`relative flex items-center gap-4 mb-3 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  <div className="w-11 h-11 shrink-0 rounded-full bg-[#C4175A]/12 border border-[#C4175A]/25 flex items-center justify-center group-hover:bg-[#C4175A]/20 group-hover:border-[#C4175A]/40 transition-colors duration-300">
                    <Icon size={18} className="text-[#C4175A]" />
                  </div>
                  <h4 className="text-[17px] sm:text-[18px] font-bold text-white">{title}</h4>
                </div>

                <p className="text-[13px] text-white/45 leading-relaxed max-w-sm md:max-w-none md:mx-0 mx-0 ml-0">
                  {desc}
                </p>

                <div className={`hidden md:block h-px w-10 bg-[#C4175A]/30 mt-5 ${isEven ? 'ml-auto' : ''}`} />
              </div>

              {/* Spacer for the opposite side on desktop */}
              <div className="hidden md:block w-1/2" />
            </div>
          );
        })}
      </div>
    </div>
  </div>
</section>
      {/* ── SIGNATURE TREATMENT ──────────────────────────────── */}
      <section className="bg-[#111318] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
          <div className="relative min-h-[320px] lg:min-h-0 overflow-hidden" data-aos="fade-right">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200"
              alt="Signature Treatment"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#111318] hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent lg:hidden" />
          </div>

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

      {/* ── PAYMENT PLANS ────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-[#070f1d] py-28 sm:py-36">
  {/* ═══════════════════════════════════════════════════════════════
      LUXURY BACKGROUND
  ═══════════════════════════════════════════════════════════════ */}

  {/* Deep atmospheric gradients */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -left-[18%] -top-[30%] h-[42rem] w-[42rem] rounded-full bg-[#C4175A]/10 blur-[140px]" />

    <div className="absolute -right-[12%] top-[8%] h-[38rem] w-[38rem] rounded-full bg-[#7c315d]/10 blur-[130px]" />

    <div className="absolute bottom-[-25%] left-[30%] h-[32rem] w-[32rem] rounded-full bg-[#243b63]/20 blur-[140px]" />
  </div>

  {/* Subtle editorial grid */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.035]"
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
      `,
      backgroundSize: "80px 80px",
    }}
  />

  {/* Soft vignette */}
  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#070f1d_90%)]" />

  {/* Top and bottom hairlines */}
  <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C4175A]/40 to-transparent" />
  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

  <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

    {/* ═══════════════════════════════════════════════════════════════
        MAIN EDITORIAL GRID
    ═══════════════════════════════════════════════════════════════ */}

    <div className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

      {/* ═══════════════════════════════════════════════════════════
          LEFT — EDITORIAL COPY
      ═══════════════════════════════════════════════════════════ */}

      <div data-aos="fade-right" className="relative">

        {/* Section label */}
        <div className="mb-9 flex items-center gap-4">
          <span className="bg-gradient-to-r from-[#C4175A] via-[#e36a91] to-[#f2c3b6] bg-clip-text text-[11px] font-bold tracking-[0.35em] text-transparent">
            01
          </span>

          <span className="h-px w-14 bg-gradient-to-r from-[#C4175A]/70 to-transparent" />

          <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/35">
            Payment Options
          </span>
        </div>

        {/* Heading */}
        <h2 className="max-w-2xl text-[clamp(3.4rem,7vw,6.2rem)] font-black leading-[0.82] tracking-[-0.055em] text-white">

          Payment,

          <br />

          <span className="bg-gradient-to-r from-[#C4175A] via-[#e25f88] to-[#f1c3b6] bg-clip-text font-light italic text-transparent">
            your way.
          </span>
        </h2>

        {/* Supporting copy */}
        <p className="mt-9 max-w-md text-[13px] leading-7 text-white/40 sm:text-sm">
          Flexible payment options designed to make your experience feel
          effortless, from your first selection to the final confirmation.
        </p>

        {/* CTA */}
        <Link
          to="/payment-plans"
          className="group mt-10 inline-flex items-center gap-4"
        >
          <span className="relative text-[10px] font-bold uppercase tracking-[0.22em] text-white">
            View all payment options

            <span className="absolute -bottom-2 left-0 h-px w-full origin-left bg-gradient-to-r from-[#C4175A] to-[#efb4b5] transition-transform duration-500 group-hover:scale-x-0" />
          </span>

          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-white/60 backdrop-blur-sm transition-all duration-500 group-hover:border-[#C4175A]/60 group-hover:bg-[#C4175A] group-hover:text-white group-hover:shadow-[0_0_30px_rgba(196,23,90,0.25)]">
            <ArrowUpRight
              size={14}
              className="transition-transform duration-500 group-hover:rotate-45"
            />
          </span>
        </Link>

        {/* Tiny editorial detail */}
        <div className="mt-14 flex items-center gap-4">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#C4175A] to-[#efb4b5] shadow-[0_0_12px_rgba(196,23,90,0.6)]" />

          <span className="text-[8px] font-medium uppercase tracking-[0.3em] text-white/20">
            Simple · Secure · Flexible
          </span>
        </div>
      </div>


      {/* ═══════════════════════════════════════════════════════════
          RIGHT — LUXURY PAYMENT PANEL
      ═══════════════════════════════════════════════════════════ */}

      <div
        data-aos="fade-left"
        data-aos-delay="150"
        className="relative"
      >

        {/* Large ghost typography */}
        <div className="pointer-events-none absolute -right-4 -top-28 select-none text-[10rem] font-black leading-none tracking-[-0.1em] text-white/[0.018] sm:-top-36 sm:text-[15rem]">
          PAY
        </div>

        {/* Outer glow */}
        <div className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-[#C4175A]/5 blur-3xl" />

        {/* Main glass panel */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-white/[0.015] shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl">

          {/* Inner highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/[0.04]" />

          {/* Top header */}
          <div className="relative flex items-center justify-between border-b border-white/[0.07] px-6 py-5 sm:px-9">

            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#C4175A] to-[#f1b6b2] shadow-[0_0_12px_rgba(196,23,90,0.7)]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/35">
                Available Methods
              </span>
            </div>

            <span className="bg-gradient-to-r from-[#C4175A] to-[#efb9b4] bg-clip-text text-[8px] font-bold uppercase tracking-[0.25em] text-transparent">
              Payment
            </span>
          </div>


          {/* ═══════════════════════════════════════════════════════
              BANK TRANSFER
          ═══════════════════════════════════════════════════════ */}

          <div className="group relative border-b border-white/[0.07] px-6 py-9 transition-all duration-500 hover:bg-white/[0.025] sm:px-9 sm:py-11">

            {/* Hover glow */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#C4175A]/[0.035] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative flex items-start justify-between gap-6">

              <div className="flex gap-5 sm:gap-7">

                <span className="bg-gradient-to-b from-[#C4175A] to-[#efb5b3] bg-clip-text pt-1 text-[10px] font-bold tracking-[0.25em] text-transparent">
                  01
                </span>

                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-[1.55rem]">
                      Bank Transfer
                    </h3>
                  </div>

                  <p className="mt-2.5 max-w-xs text-[11px] leading-6 text-white/35 sm:text-[12px]">
                    Direct and secure payment through your bank.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-white/30 transition-all duration-500 group-hover:border-[#C4175A]/40 group-hover:bg-[#C4175A]/10 group-hover:text-[#efb6b5] sm:flex">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
            </div>
          </div>


          {/* ═══════════════════════════════════════════════════════
              MOBILE TRANSFER
          ═══════════════════════════════════════════════════════ */}

          <div className="group relative px-6 py-9 transition-all duration-500 hover:bg-white/[0.025] sm:px-9 sm:py-11">

            {/* Hover glow */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#C4175A]/[0.035] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative flex items-start justify-between gap-6">

              <div className="flex gap-5 sm:gap-7">

                <span className="bg-gradient-to-b from-[#C4175A] to-[#efb5b3] bg-clip-text pt-1 text-[10px] font-bold tracking-[0.25em] text-transparent">
                  02
                </span>

                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-[1.55rem]">
                    Mobile Transfer
                  </h3>

                  <p className="mt-2.5 max-w-xs text-[11px] leading-6 text-white/35 sm:text-[12px]">
                    A convenient way to complete your payment on the go.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-white/30 transition-all duration-500 group-hover:border-[#C4175A]/40 group-hover:bg-[#C4175A]/10 group-hover:text-[#efb6b5] sm:flex">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
            </div>
          </div>


          {/* ═══════════════════════════════════════════════════════
              PANEL FOOTER
          ═══════════════════════════════════════════════════════ */}

          <div className="relative flex items-center gap-4 border-t border-white/[0.07] px-6 py-5 sm:px-9">

            <div className="h-px flex-1 bg-gradient-to-r from-[#C4175A]/50 via-[#C4175A]/10 to-transparent" />

            <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-white/20">
              Explore details
            </span>
          </div>
        </div>


        {/* ═══════════════════════════════════════════════════════
            FLOATING BADGE
        ═══════════════════════════════════════════════════════ */}

        <div className="absolute -bottom-6 -left-4 hidden rounded-full border border-white/[0.08] bg-[#0b1526]/90 px-5 py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:block">

          <div className="flex items-center gap-3">

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#C4175A]/20 to-[#efb6b5]/10">
              <Check
                size={12}
                className="text-[#e9829f]"
              />
            </span>

            <span className="bg-gradient-to-r from-white/60 to-white/30 bg-clip-text text-[8px] font-semibold uppercase tracking-[0.25em] text-transparent">
              Flexible &amp; Convenient
            </span>
          </div>
        </div>
      </div>
    </div>


    {/* ═══════════════════════════════════════════════════════════════
        BOTTOM EDITORIAL LINE
    ═══════════════════════════════════════════════════════════════ */}

    <div
      data-aos="fade-up"
      data-aos-delay="250"
      className="mt-24 flex items-center gap-5 sm:mt-32"
    >
      <span className="bg-gradient-to-r from-[#C4175A] to-[#efb6b5] bg-clip-text text-[8px] font-bold tracking-[0.3em] text-transparent">
        PAYMENT
      </span>

      <div className="h-px flex-1 bg-gradient-to-r from-white/10 via-white/[0.04] to-transparent" />

      <span className="text-[8px] tracking-[0.25em] text-white/15">
        01 — 02
      </span>
    </div>

  </div>
</section>
      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
     
      {/* ── ABOUT SNAPSHOT ───────────────────────────────────── */}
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

      {/* ── BOOKING CTA ──────────────────────────────────────── */}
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
            {/* Bottom Book Now button */}
            <button
              onClick={() => setShowBookingPopup(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 bg-[#C4175A] text-white font-bold text-[14px] rounded-full hover:bg-[#a8124d] transition-all duration-300 shadow-[0_4px_24px_rgba(196,23,90,0.4)]"
            >
              Book Now <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}