import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";

// ── ALL STYLES PER CATEGORY ─────────────────────────────────────────────────
const SERVICES = [
  {
    title: "Lash Extensions",
    video: "/glob.mp4",
    styles: [
      { name: "Classic Set", price: "₦35,000", duration: "2 hrs", maintenance: "Every 2–3 weeks", desc: "One extension per natural lash for a clean, defined look. Perfect for first-timers seeking a natural mascara effect without the daily application.", includes: ["Patch test", "Aftercare kit", "Lash comb"], image: "https://source.unsplash.com/featured/400x300/?lashes,classic" },
      { name: "Hybrid Set", price: "₦45,000", duration: "2.5 hrs", maintenance: "Every 2–3 weeks", desc: "A blend of classic and volume techniques delivering textured, wispy lashes with natural dimension and depth.", includes: ["Consultation", "Aftercare kit", "Lash comb"], image: "https://source.unsplash.com/featured/400x300/?lashes,hybrid" },
      { name: "Volume Set", price: "₦50,000", duration: "2.5 hrs", maintenance: "Every 2 weeks", desc: "Multiple ultra-fine extensions fanned onto each natural lash for full, fluffy, bold lashes with maximum impact.", includes: ["Consultation", "Aftercare kit", "Lash comb"], image: "https://source.unsplash.com/featured/400x300/?volume-lashes" },
      { name: "Mega Volume", price: "₦65,000", duration: "3 hrs", maintenance: "Every 2 weeks", desc: "The most dramatic lash option — ultra-fine fans of 8–16 extensions per lash for extraordinary fullness and intensity.", includes: ["Consultation", "Aftercare serum", "Lash comb"], image: "https://source.unsplash.com/featured/400x300/?mega-volume-lashes" },
      { name: "Wispy / Kim K Set", price: "₦55,000", duration: "2.5 hrs", maintenance: "Every 2–3 weeks", desc: "Staggered spiky lashes alternating long and short for a feathery, editorial-level result inspired by celebrity looks.", includes: ["Consultation", "Aftercare kit", "Lash comb"], image: "https://source.unsplash.com/featured/400x300/?wispy-lashes" },
      { name: "Cat Eye Set", price: "₦48,000", duration: "2 hrs", maintenance: "Every 2–3 weeks", desc: "Extensions are longest at the outer corners to elongate and lift the eye into an elegant, feline shape.", includes: ["Consultation", "Aftercare kit", "Lash comb"], image: "https://source.unsplash.com/featured/400x300/?cat-eye-lashes" },
      { name: "Doll Eye Set", price: "₦48,000", duration: "2 hrs", maintenance: "Every 2–3 weeks", desc: "Longest extensions placed at the centre of the eye to create an open, wide-eyed, youthful appearance.", includes: ["Consultation", "Aftercare kit", "Lash comb"], image: "https://source.unsplash.com/featured/400x300/?doll-eye-lashes" },
      { name: "Lash Lift & Tint", price: "₦22,000", duration: "1 hr", maintenance: "Every 6–8 weeks", desc: "A semi-permanent treatment that curls and darkens your natural lashes — no extensions required. Low maintenance, high impact.", includes: ["Tint included", "Keratin treatment", "Aftercare guide"], image: "https://source.unsplash.com/featured/400x300/?lash-lift" },
      { name: "Lash Infill", price: "₦25,000", duration: "1 hr", maintenance: "Every 2–3 weeks", desc: "A top-up appointment to replace naturally shed extensions and restore your set to full, fresh density.", includes: ["Assessment", "Lash removal if needed", "Aftercare reminder"], image: "https://source.unsplash.com/featured/400x300/?lash-fill" },
      { name: "Lash Removal", price: "₦8,000", duration: "30 min", maintenance: "N/A", desc: "Gentle, professional removal of your existing lash extensions using a professional-grade dissolving solution.", includes: ["Conditioning treatment", "Natural lash assessment"], image: "https://source.unsplash.com/featured/400x300/?lash-removal" },
    ],
  },
  {
    title: "Makeup Artistry",
    video: "/glob.mp4",
    styles: [
      { name: "Soft Glam", price: "₦25,000", duration: "1.5 hrs", maintenance: "N/A", desc: "Subtle, everyday glam featuring a natural base, soft smoky eye, and glossy lip. Effortlessly polished.", includes: ["Skin prep", "Setting spray", "Touch-up kit"], image: "https://source.unsplash.com/featured/400x300/?soft-glam-makeup" },
      { name: "Full Glam", price: "₦40,000", duration: "2 hrs", maintenance: "N/A", desc: "Bold and dramatic. Full-coverage contoured skin, intense eye, full lashes, and a striking lip designed to turn heads.", includes: ["Skin prep", "Lashes included", "Setting spray"], image: "https://source.unsplash.com/featured/400x300/?full-glam-makeup" },
      { name: "Bridal Makeup", price: "₦80,000", duration: "3 hrs", maintenance: "N/A", desc: "A flawless, long-wearing bridal look tailored to your skin, theme, and vision — made to photograph beautifully all day.", includes: ["Trial session", "Lashes included", "Touch-up kit", "Setting spray"], image: "https://source.unsplash.com/featured/400x300/?bridal-makeup" },
      { name: "Airbrush Makeup", price: "₦55,000", duration: "2 hrs", maintenance: "N/A", desc: "Ultra-lightweight foundation applied via airbrush for a seamless, pore-blurring finish that lasts 16+ hours.", includes: ["Skin prep", "Setting spray", "Touch-up kit"], image: "https://source.unsplash.com/featured/400x300/?airbrush-makeup" },
      { name: "Editorial Makeup", price: "₦70,000", duration: "2.5 hrs", maintenance: "N/A", desc: "Creative, avant-garde looks designed for photoshoots, fashion week, film, and artistic production work.", includes: ["Concept consultation", "Special FX available", "On-set availability"], image: "https://source.unsplash.com/featured/400x300/?editorial-makeup" },
      { name: "No-Makeup Makeup", price: "₦20,000", duration: "1 hr", maintenance: "N/A", desc: "Skin-forward finish that enhances your features while looking completely bare-faced and radiant.", includes: ["Skin prep", "Setting spray"], image: "https://source.unsplash.com/featured/400x300/?natural-makeup" },
      { name: "Evening / Party Glam", price: "₦35,000", duration: "1.5 hrs", maintenance: "N/A", desc: "Polished event-ready look for dinners, concerts, galas, and night-out occasions. Camera-ready guaranteed.", includes: ["Skin prep", "Lashes optional", "Setting spray"], image: "https://source.unsplash.com/featured/400x300/?party-makeup" },
      { name: "Contour & Highlight", price: "₦18,000", duration: "1 hr", maintenance: "N/A", desc: "Sculpting and illuminating the face using strategic highlight and contour for a chiselled, defined look.", includes: ["Skin prep", "Setting spray"], image: "https://source.unsplash.com/featured/400x300/?contour-makeup" },
    ],
  },
  {
    title: "Spa Therapy",
    video: "/glob.mp4",
    styles: [
      { name: "Swedish Massage", price: "₦30,000", duration: "1 hr", maintenance: "Monthly recommended", desc: "Classic relaxation massage using long, smooth strokes to ease tension, improve circulation, and calm the nervous system.", includes: ["Aromatherapy oils", "Warm towels", "Herbal tea"], image: "https://source.unsplash.com/featured/400x300/?swedish-massage" },
      { name: "Hot Stone Therapy", price: "₦45,000", duration: "1.5 hrs", maintenance: "Monthly recommended", desc: "Heated basalt stones placed on key energy points and used in massage strokes to melt deep muscle tension.", includes: ["Aromatherapy", "Warm towels", "Herbal tea"], image: "https://source.unsplash.com/featured/400x300/?hot-stone-massage" },
      { name: "Deep Tissue Massage", price: "₦40,000", duration: "1.5 hrs", maintenance: "Every 2–4 weeks", desc: "Firm, targeted pressure on deeper muscle layers to relieve chronic tension, knots, and postural issues.", includes: ["Muscle assessment", "Warm towels", "Post-session stretching guide"], image: "https://source.unsplash.com/featured/400x300/?deep-tissue-massage" },
      { name: "Detox Body Wrap", price: "₦50,000", duration: "1.5 hrs", maintenance: "Monthly recommended", desc: "A nourishing body wrap using mineral-rich clays and botanicals to draw out toxins, hydrate and smooth the skin.", includes: ["Exfoliation", "Clay wrap", "Hydrating lotion"], image: "https://source.unsplash.com/featured/400x300/?body-wrap-spa" },
      { name: "Lymphatic Drainage", price: "₦55,000", duration: "1 hr", maintenance: "Weekly for best results", desc: "Gentle, rhythmic strokes to stimulate the lymphatic system, reduce bloating, puffiness, and promote detoxification.", includes: ["Pre-session assessment", "Warm towels", "Herbal tea"], image: "https://source.unsplash.com/featured/400x300/?lymphatic-massage" },
      { name: "Aromatherapy Massage", price: "₦35,000", duration: "1 hr", maintenance: "Monthly recommended", desc: "A relaxing massage using your choice of therapeutic essential oil blends to balance mood and restore energy.", includes: ["Oil consultation", "Warm towels", "Herbal tea"], image: "https://source.unsplash.com/featured/400x300/?aromatherapy-massage" },
      { name: "Prenatal Massage", price: "₦38,000", duration: "1 hr", maintenance: "Every 2–4 weeks", desc: "Safe, nurturing massage designed for expecting mothers to ease back pain, swelling, and pregnancy discomfort.", includes: ["Pregnancy pillow", "Gentle oils", "Warm towels"], image: "https://source.unsplash.com/featured/400x300/?prenatal-massage" },
      { name: "Couple's Spa Package", price: "₦90,000", duration: "2 hrs", maintenance: "N/A", desc: "A shared spa experience for two — side-by-side massages, body scrubs, and a champagne toast to finish.", includes: ["2x Swedish massage", "Body scrub", "Champagne"], image: "https://source.unsplash.com/featured/400x300/?couples-spa" },
    ],
  },
  {
    title: "Hair Studio",
    video: "/glob.mp4",
    styles: [
      { name: "Silk Press", price: "₦20,000", duration: "2 hrs", maintenance: "Every 2–3 weeks", desc: "A heat styling technique that straightens natural hair to a silky, bone-straight finish without a relaxer.", includes: ["Shampoo & condition", "Heat protectant", "Finishing serum"], image: "https://source.unsplash.com/featured/400x300/?silk-press-hair" },
      { name: "Box Braids", price: "₦45,000", duration: "4–6 hrs", maintenance: "Every 6–8 weeks", desc: "Individual plaited extensions sectioned into neat squares throughout the scalp. Timeless, protective, and versatile.", includes: ["Hair included", "Scalp treatment", "Edge styling"], image: "https://source.unsplash.com/featured/400x300/?box-braids" },
      { name: "Knotless Braids", price: "₦55,000", duration: "5–7 hrs", maintenance: "Every 6–8 weeks", desc: "A modern braiding technique starting with your natural hair — no knot at the root for less tension and more comfort.", includes: ["Hair included", "Scalp treatment", "Edge styling"], image: "https://source.unsplash.com/featured/400x300/?knotless-braids" },
      { name: "Cornrows", price: "₦15,000", duration: "1.5–3 hrs", maintenance: "Every 3–4 weeks", desc: "Classic flat braids close to the scalp in a range of patterns — straight back, geometric, tribal, and custom designs.", includes: ["Scalp treatment", "Edge styling"], image: "https://source.unsplash.com/featured/400x300/?cornrows" },
      { name: "Hair Coloring", price: "₦35,000", duration: "2–4 hrs", maintenance: "Every 4–6 weeks", desc: "Full colour, highlights, balayage, or ombre — applied with premium dyes to protect and enhance your hair.", includes: ["Consultation", "Conditioning treatment", "Style finish"], image: "https://source.unsplash.com/featured/400x300/?hair-coloring" },
      { name: "Wig Installation", price: "₦25,000", duration: "1.5 hrs", maintenance: "Every 2–4 weeks", desc: "Professional wig installation with seamless blending, baby hair styling, and a secure finish for any lace type.", includes: ["Gel & glue", "Baby hair styling", "Edge control"], image: "https://source.unsplash.com/featured/400x300/?wig-installation" },
      { name: "Locs Styling", price: "₦30,000", duration: "2–4 hrs", maintenance: "Every 4–6 weeks", desc: "Retwisting, interlocking, and styling of starter or mature locs. Includes scalp treatment and shine oil.", includes: ["Scalp oil treatment", "Retwist", "Shine finish"], image: "https://source.unsplash.com/featured/400x300/?dreadlocks-styling" },
      { name: "Blowout & Style", price: "₦18,000", duration: "1.5 hrs", maintenance: "Weekly optional", desc: "A thorough shampoo, deep condition, blowout, and finishing style tailored to your hair texture and goal.", includes: ["Shampoo & condition", "Heat protectant", "Finishing spray"], image: "https://source.unsplash.com/featured/400x300/?blowout-hairstyle" },
    ],
  },
  {
    title: "Nail Lounge",
    video: "/glob.mp4",
    styles: [
      { name: "Gel Manicure", price: "₦12,000", duration: "1 hr", maintenance: "Every 2–3 weeks", desc: "Long-lasting gel polish on natural nails with a flawless chip-free finish that shines for weeks.", includes: ["Cuticle care", "Hand massage", "LED cure"], image: "https://source.unsplash.com/featured/400x300/?gel-manicure" },
      { name: "Acrylic Full Set", price: "₦20,000", duration: "1.5 hrs", maintenance: "Every 2–3 weeks", desc: "Full set of sculpted acrylic extensions in your chosen shape and length — strong, durable, and customisable.", includes: ["Shaping & filing", "Polish of choice", "Cuticle care"], image: "https://source.unsplash.com/featured/400x300/?acrylic-nails" },
      { name: "French Tips", price: "₦15,000", duration: "1 hr", maintenance: "Every 2–3 weeks", desc: "The timeless classic — soft pink base with clean white tips. Available in gel, acrylic, or press-on.", includes: ["Cuticle care", "Hand massage", "Top coat"], image: "https://source.unsplash.com/featured/400x300/?french-tip-nails" },
      { name: "Chrome Nails", price: "₦22,000", duration: "1.5 hrs", maintenance: "Every 2–3 weeks", desc: "A mirror-finish chrome powder applied over gel for a futuristic, ultra-reflective metallic nail effect.", includes: ["Gel base", "Chrome powder", "Top coat"], image: "https://source.unsplash.com/featured/400x300/?chrome-nails" },
      { name: "Nail Art Design", price: "₦25,000", duration: "2 hrs", maintenance: "Every 2–3 weeks", desc: "Custom hand-painted nail art — florals, abstracts, gemstone embellishments, or any design you can imagine.", includes: ["Design consultation", "Gel base", "Embellishments"], image: "https://source.unsplash.com/featured/400x300/?nail-art" },
      { name: "Pedicure Deluxe", price: "₦18,000", duration: "1.5 hrs", maintenance: "Every 3–4 weeks", desc: "Luxury foot soak, exfoliation, callus removal, nail shaping, cuticle care, hot towel, massage, and polish.", includes: ["Foot soak", "Scrub & mask", "Massage", "Polish"], image: "https://source.unsplash.com/featured/400x300/?pedicure" },
      { name: "Ombre / Gradient Nails", price: "₦24,000", duration: "1.5 hrs", maintenance: "Every 2–3 weeks", desc: "A seamless colour fade blending two or more shades for a soft, dreamy gradient effect across every nail.", includes: ["Gel base", "Gradient blend", "Top coat"], image: "https://source.unsplash.com/featured/400x300/?ombre-nails" },
      { name: "Press-On Application", price: "₦10,000", duration: "45 min", maintenance: "Every 1–2 weeks", desc: "Professional-grade press-on nails shaped, sized, and applied for a salon-quality look in under an hour.", includes: ["Sizing & filing", "Adhesive application", "Finishing serum"], image: "https://source.unsplash.com/featured/400x300/?press-on-nails" },
      { name: "Gel X Extensions", price: "₦28,000", duration: "2 hrs", maintenance: "Every 3 weeks", desc: "Full-cover soft gel extensions applied over your natural nail — flexible, lightweight, and incredibly natural-looking.", includes: ["Prep & prime", "Extension set", "Gel polish", "Top coat"], image: "https://source.unsplash.com/featured/400x300/?gel-x-nails" },
    ],
  },
];

// ── MODAL COMPONENT ──────────────────────────────────────────────────────────
function StyleModal({ item, category, onClose, onBook }) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "rgba(5,10,28,0.9)",
        backdropFilter: "blur(16px)",
        animation: "fadeIn 0.25s ease",
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(28px) scale(0.96); opacity: 0 } to { transform: translateY(0) scale(1); opacity: 1 } }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');
      `}</style>

      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 500,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#0D1B3E",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 28,
          animation: "slideUp 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* IMAGE CONTAINER - FIXED STYLING */}
        <div
          style={{
            height: 220,
            backgroundColor: "#0a1030",
            borderRadius: "28px 28px 0 0",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {item.image && !imgError ? (
            <>
              {!imgLoaded && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#0a1030",
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      border: "2px solid rgba(196,23,90,0.3)",
                      borderTopColor: "#C4175A",
                      borderRadius: "50%",
                      animation: "spin 0.8s linear infinite",
                    }}
                  />
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
              )}
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: imgLoaded ? "block" : "none",
                }}
                onLoad={() => setImgLoaded(true)}
                onError={() => {
                  setImgError(true);
                  setImgLoaded(false);
                }}
              />
            </>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.05,
                  backgroundImage: "radial-gradient(circle at 30% 50%, #C4175A 0%, transparent 60%), radial-gradient(circle at 70% 50%, #C4A35A 0%, transparent 60%)",
                }}
              />
              <span style={{ fontSize: 48, opacity: 0.2, userSelect: "none" }}>💅</span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{item.name}</span>
            </div>
          )}
        </div>

        {/* BODY */}
        <div style={{ padding: "28px 28px 32px" }}>
          {/* CATEGORY LABEL */}
          <p style={{ fontSize: 10, letterSpacing: "2.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 8, fontFamily: "sans-serif" }}>
            {category}
          </p>

          {/* TITLE */}
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 400, color: "#fff", marginBottom: 8, lineHeight: 1.2 }}>
            {item.name}
          </h3>

          {/* PRICE */}
          <p style={{ fontSize: 24, fontWeight: 600, color: "#C4A35A", marginBottom: 18, fontFamily: "sans-serif" }}>
            {item.price}
          </p>

          {/* DESCRIPTION */}
          <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.85, marginBottom: 22, fontFamily: "sans-serif" }}>
            {item.desc}
          </p>

          {/* DETAILS GRID */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 22 }}>
            {[
              { label: "Duration", value: item.duration },
              { label: "Maintenance", value: item.maintenance },
            ].map(d => (
              <div
                key={d.label}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                  padding: "12px 16px",
                }}
              >
                <p style={{ fontSize: 10, letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: 5, fontFamily: "sans-serif" }}>
                  {d.label}
                </p>
                <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.8)", fontFamily: "sans-serif" }}>
                  {d.value}
                </p>
              </div>
            ))}
          </div>

          {/* INCLUDES */}
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 10, letterSpacing: "1.8px", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: 12, fontFamily: "sans-serif" }}>
              What's Included
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {item.includes.map(inc => (
                <span
                  key={inc}
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.65)",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 100,
                    padding: "5px 14px",
                    fontFamily: "sans-serif",
                  }}
                >
                  {inc}
                </span>
              ))}
            </div>
          </div>

          {/* ACTIONS */}
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={() => onBook(item, category)}
              style={{
                flex: 1,
                background: "#C4175A",
                color: "#fff",
                border: "none",
                borderRadius: 100,
                padding: "14px 20px",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "sans-serif",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#d91e68"}
              onMouseLeave={e => e.currentTarget.style.background = "#C4175A"}
            >
              Book Appointment
            </button>
            <button
              onClick={onClose}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.5)",
                borderRadius: 100,
                padding: "14px 20px",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "sans-serif",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Services() {
  const video = "/glob.mp4";

  const [openDropdown, setOpenDropdown] = useState(null);
  const [modal, setModal] = useState(null);

  const handleBook = (item, category) => {
    localStorage.setItem(
      "selectedService",
      JSON.stringify({ service: category, style: item.name, price: item.price })
    );
    setModal(null);

    // Scroll to appointment section if on same page
    const apptSection = document.getElementById("appointment");
    if (apptSection) {
      apptSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href =
        "/appointment?service=" +
        encodeURIComponent(category) +
        "&style=" +
        encodeURIComponent(item.name);
    }
  };

  return (
    <Layout>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;1,300;1,400&display=swap');
      `}</style>

      {/* ── HERO — UNCHANGED ────────────────────────── */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black">
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1535]/70 via-[#0A1535]/60 to-black" />
        <div className="relative text-center px-6">
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black text-white leading-tight">
            Our Luxury <span className="text-[#C4175A] italic font-light">Services</span>
          </h1>
          <p className="mt-5 text-white/60 max-w-xl mx-auto text-sm">
            A complete beauty experience crafted with precision, elegance, and modern luxury aesthetics.
          </p>
        </div>
      </section>

      {/* ── SERVICES SECTION ────────────────────────── */}
      <section className="bg-[#0A1535] text-white pt-20 pb-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => (
              <div key={i}>

                {/* VIDEO CARD */}
                <div className="relative rounded-3xl overflow-hidden" style={{ height: 440 }}>

                  {/* VIDEO */}
                  <video
                    src={service.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: 0.45,
                      transform: "scale(1.08)",
                    }}
                  />

                  {/* DEEP GRADIENT — makes text readable */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to bottom, rgba(8,17,46,0.05) 0%, rgba(8,17,46,0.3) 45%, rgba(8,17,46,0.92) 100%)",
                    }}
                  />

                  {/* TEXT + BUTTON — placed directly on video */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "0 28px 30px",
                    }}
                  >
                    {/* CATEGORY NAME ON VIDEO */}
                    <h2
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                        fontWeight: 400,
                        color: "#ffffff",
                        letterSpacing: "0.2px",
                        lineHeight: 1.15,
                        marginBottom: 16,
                        textShadow: "0 2px 20px rgba(0,0,0,0.8)",
                      }}
                    >
                      {service.title}
                    </h2>

                    {/* SEE ALL STYLES BUTTON */}
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === i ? null : i)
                      }
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.28)",
                        color: "#ffffff",
                        fontSize: 11,
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        padding: "11px 22px",
                        borderRadius: 100,
                        cursor: "pointer",
                        backdropFilter: "blur(5px)",
                        transition: "all 0.25s",
                        fontFamily: "sans-serif",
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.28)";
                      }}
                    >
                      See All Styles
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: 9,
                          transition: "transform 0.3s",
                          transform: openDropdown === i ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        ▼
                      </span>
                    </button>
                  </div>
                </div>

                {/* DROPDOWN — slides below card */}
                <div
                  style={{
                    overflow: "hidden",
                    maxHeight: openDropdown === i ? 500 : 0,
                    transition: "max-height 0.5s cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderTop: "none",
                      borderRadius: "0 0 20px 20px",
                      padding: "18px 20px 24px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: 10,
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.25)",
                        marginBottom: 14,
                        fontFamily: "sans-serif",
                      }}
                    >
                      Select a style to view details &amp; pricing
                    </p>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 8,
                      }}
                    >
                      {service.styles.map((style, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setModal({ item: style, category: service.title });
                            setOpenDropdown(null);
                          }}
                          style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "rgba(255,255,255,0.75)",
                            fontSize: 12.5,
                            padding: "10px 14px",
                            borderRadius: 12,
                            cursor: "pointer",
                            textAlign: "left",
                            transition: "all 0.18s ease",
                            fontFamily: "sans-serif",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 8,
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = "rgba(196,23,90,0.12)";
                            e.currentTarget.style.borderColor = "rgba(196,23,90,0.35)";
                            e.currentTarget.style.color = "#fff";
                            e.currentTarget.style.transform = "translateX(5px)";
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                            e.currentTarget.style.color = "rgba(255,255,255,0.75)";
                            e.currentTarget.style.transform = "translateX(0)";
                          }}
                        >
                          <span>{style.name}</span>
                          <span
                            style={{
                              fontSize: 11,
                              color: "#C4A35A",
                              flexShrink: 0,
                              fontWeight: 500,
                            }}
                          >
                            {style.price}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODAL ────────────────────────────────────── */}
      {modal && (
        <StyleModal
          item={modal.item}
          category={modal.category}
          onClose={() => setModal(null)}
          onBook={handleBook}
        />
      )}

    </Layout>
  );
}