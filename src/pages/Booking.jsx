import React, { useState, useMemo } from "react";
import {
  Scissors,
  Sparkles,
  Eye,
  Footprints,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Check,
  Lock,
  ChevronRight,
  ChevronLeft,
  Image as ImageIcon,
  CalendarDays,
  Clock3,
  User,
  MessageSquare,
  ClipboardCheck,
  ArrowRight,
  ArrowLeft,
  Sparkle,
} from "lucide-react";

/* ============================================================================
   SERVICE DATA — placeholder-editable block.
   Everything below (names, prices, durations, images) is what the future
   Admin panel will read/write. Durations are estimated standard times and
   are flagged so they're easy to spot & correct once real numbers are set.
   Replace BRAND_NAME / logo mark when ready.
============================================================================ */

const BRAND_NAME = "S                                     .E.                        T ";

const money = (n) => `₦${n.toLocaleString("en-NG")}`;

const item = (name, price, duration, opts = {}) => ({
  name,
  price,
  duration, // minutes, or null if truly TBD
  priceLabel: opts.priceLabel || money(price),
  isVariable: !!opts.isVariable, // range / "from" / "per unit" pricing
  note: opts.note || null,
});

const SERVICES = {
  hair: {
    label: "Hair",
    icon: Scissors,
    hasSub: true,
    allowCustom: true,
    sub: {
      Styling: [
        item("Installation", 38000, 180),
        item("360 Installation", 73000, 240),
        item("Ponytail (Basic)", 28000, 90),
        item("Frontal Ponytail", 48000, 120),
        item("Half and Half Frontal Ponytail", 53000, 130),
        item("Half and Half Ponytail", 33000, 100),
        item("Basic Sew-in", 28000, 90),
        item("C Part Sew-in", 33000, 100),
        item("Versatile Sew-in", 38000, 120),
        item("Styling of Sew-in", 18000, 60),
        item("Installation Touch Up & Styling", 23000, 60),
        item("Natural Hair Straightening", 8000, 45),
        item("Wig Styling (Curling)", 18000, 60),
        item("Wig Styling (Straight)", 15000, 45),
        item("Revamping", 20000, 60),
      ],
      Coloring: [
        item("Hair Bleaching", 10000, 60),
        item("Hair Dye", 25000, 90),
        item("Black Colour", 15000, 60),
        item("Extra Colour", 15000, 30, { priceLabel: "₦15,000 / colour", isVariable: true }),
      ],
      Relaxing: [
        item("Without Relaxer", 4500, 45),
        item("With Our Relaxer (1)", 7000, 60),
        item("With Our Relaxer (2)", 8500, 75),
        item("Texturizing Without Our Product", 5000, 45),
        item("Texturizing With Our Product", 12000, 75, {
          priceLabel: "From ₦12,000",
          isVariable: true,
          note: "Final price confirmed in-studio",
        }),
      ],
      Loosening: [
        item("Loosening", 2000, 30),
        item("Wash and Dry", 5000, 45),
        item("Steaming", 15000, 30),
        item("Hair Trimming", 4000, 20),
        item("Wash & Didi", 12000, 60),
        item("Didi Only", 8000, 45),
      ],
      Braiding: [
        item("Cornrow (10 Cornrows)", 5000, 60),
        item("Cornrow (Above 10 Cornrows)", 6000, 90, {
          priceLabel: "₦6,000 – ₦8,000",
          isVariable: true,
          note: "Final price confirmed in-studio",
        }),
        item("Wash & Cornrows (10 Cornrows)", 10000, 90),
        item("Wash & Cornrows (Above 10 Cornrows)", 11000, 120, {
          priceLabel: "₦11,000 – ₦13,000",
          isVariable: true,
          note: "Final price confirmed in-studio",
        }),
        item("Natural Wash & Blow Dry (10 Cornrows)", 18000, 90),
      ],
    },
  },
  nails: {
    label: "Nail Lounge",
    icon: Sparkles,
    hasSub: false,
    items: [
      item("Acrylic Short (with design, every finger)", 23000, 90),
      item("Gel Sticker (with design)", 18000, 75),
      item("Gel Polish (Toes)", 7000, 45),
      item("Plain Acrylic Short", 18000, 60),
      item("Acrylic Toe (Plain)", 12000, 45),
      item("Acrylic Plain (Medium)", 21000, 75),
      item("Gel Polish (Medium) with French Tip", 21000, 90),
      item("Gel Polish (Natural Fingers)", 8000, 30),
    ],
  },
  pedicureManicure: {
    label: "Pedicure & Manicure",
    icon: Footprints,
    hasSub: true,
    sub: {
      Pedicure: [
        item("Pedicure — Basic", 15000, 45),
        item("Pedicure — Classic", 20000, 60),
        item("Pedicure — Gel", 22000, 75),
        item("Pedicure — Jelly", 20000, 60),
      ],
      Manicure: [],
    },
  },
  lashes: {
    label: "Lashes",
    icon: Eye,
    hasSub: false,
    items: [
      item("Normal Classic Lash", 20000, 60),
      item("Normal Hybrid Lash", 30000, 75),
      item("Wispy Hybrid Lash", 35000, 90),
      item("Cat Eye Hybrid Lash", 35000, 90),
    ],
  },
};

const CATEGORY_ORDER = ["hair", "nails", "pedicureManicure", "lashes"];

const STEPS = [
  { id: 1, label: "Service", icon: Sparkle },
  { id: 2, label: "Date", icon: CalendarDays },
  { id: 3, label: "Time", icon: Clock3 },
  { id: 4, label: "Details", icon: User },
  { id: 5, label: "Notes", icon: MessageSquare },
  { id: 6, label: "Summary", icon: ClipboardCheck },
];

// Studio hours: Tue–Sat, 9:00 AM – 8:00 PM
const OPEN_MINUTE = 9 * 60;
const CLOSE_MINUTE = 20 * 60;
const CLOSED_DAYS = [0, 1]; // Sun, Mon

const CUSTOMER_ACCOUNT = {
  name: "Amara Johnson",
  email: "amara.johnson@email.com",
  phone: "",
};

/* ---------------------------- helpers ---------------------------- */

function formatDuration(min) {
  if (min == null) return "Confirmed in-studio";
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h && m) return `${h}h ${m}m`;
  if (h) return `${h}h`;
  return `${m}m`;
}

function seedFromString(str) {
  let h = 0;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Simulated booked ranges for a given date — stands in for real
// availability data the backend will eventually own.
function bookedRangesForDate(dateKey) {
  const rand = mulberry32(seedFromString(dateKey));
  const ranges = [];
  const count = 2 + Math.floor(rand() * 2);
  for (let i = 0; i < count; i++) {
    const startSlot = OPEN_MINUTE + Math.floor(rand() * ((CLOSE_MINUTE - OPEN_MINUTE) / 30)) * 30;
    const len = [30, 60, 90][Math.floor(rand() * 3)];
    ranges.push([startSlot, Math.min(startSlot + len, CLOSE_MINUTE)]);
  }
  return ranges;
}

function buildDateList(days = 21) {
  const out = [];
  const today = new Date(2026, 7, 10); // Mon, Aug 10 2026
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    out.push(d);
  }
  return out;
}

function dateKey(d) {
  return d.toISOString().slice(0, 10);
}

function buildTimeSlots(dateObj, totalDuration) {
  if (!dateObj) return [];
  const booked = bookedRangesForDate(dateKey(dateObj));
  const slots = [];
  for (let t = OPEN_MINUTE; t < CLOSE_MINUTE; t += 30) {
    const end = t + totalDuration;
    const closedOut = end > CLOSE_MINUTE;
    const overlap = booked.some(([bs, be]) => t < be && end > bs);
    slots.push({
      minute: t,
      label: minuteTo12h(t),
      available: !closedOut && !overlap,
    });
  }
  return slots;
}

function minuteTo12h(min) {
  const h24 = Math.floor(min / 60);
  const m = min % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${period}`;
}

function genId(prefix, len = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${out}`;
}

/* ============================================================================
   COMPONENT
============================================================================ */

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [furthest, setFurthest] = useState(1);

  const [activeCategory, setActiveCategory] = useState("hair");
  const [activeSub, setActiveSub] = useState("Styling");
  const [customText, setCustomText] = useState("");

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [customer, setCustomer] = useState(CUSTOMER_ACCOUNT);
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [appointment, setAppointment] = useState(null);

  const dateList = useMemo(() => buildDateList(21), []);

  const cartDuration = useMemo(
    () => cart.reduce((sum, c) => sum + (c.duration ?? 30), 0),
    [cart]
  );
  const cartHasVariable = cart.some((c) => c.isVariable || c.duration == null);
  const cartPrice = useMemo(
    () => cart.reduce((sum, c) => sum + (c.price ?? 0), 0),
    [cart]
  );

  const timeSlots = useMemo(
    () => buildTimeSlots(selectedDate, cartDuration || 30),
    [selectedDate, cartDuration]
  );

  function addToCart(categoryKey, subKey, it) {
    setCart((prev) => [
      ...prev,
      {
        id: `${categoryKey}-${subKey || ""}-${it.name}-${prev.length}`,
        category: SERVICES[categoryKey].label,
        sub: subKey,
        name: it.name,
        price: it.price,
        priceLabel: it.priceLabel,
        duration: it.duration,
        isVariable: it.isVariable,
        note: it.note,
      },
    ]);
  }

  function addCustomRequest() {
    if (!customText.trim()) return;
    setCart((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        category: "Hair — Custom Request",
        sub: null,
        name: customText.trim(),
        price: null,
        priceLabel: "TBD",
        duration: null,
        isVariable: true,
        note: "Price & duration confirmed in-studio",
      },
    ]);
    setCustomText("");
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }

  function goTo(n) {
    if (n <= furthest) setStep(n);
  }

  function advance() {
    const next = Math.min(step + 1, 6);
    setStep(next);
    setFurthest((f) => Math.max(f, next));
  }

  function back() {
    setStep((s) => Math.max(1, s - 1));
  }

  function canAdvance() {
    if (step === 1) return cart.length > 0;
    if (step === 2) return !!selectedDate;
    if (step === 3) return !!selectedTime;
    if (step === 4) return !!customer.phone.trim();
    return true;
  }

  function submitAppointment() {
    const now = new Date(2026, 7, 10);
    const record = {
      id: genId("APT"),
      reference: genId("REF", 8),
      user: customer,
      services: cart,
      date: selectedDate,
      time: selectedTime,
      duration: cartDuration,
      price: cartPrice,
      hasVariablePricing: cartHasVariable,
      notes: notes.trim() || null,
      status: "Pending",
      createdAt: now,
    };
    setAppointment(record);
    setSubmitted(true);
  }

  function resetAll() {
    setCart([]);
    setSelectedDate(null);
    setSelectedTime(null);
    setNotes("");
    setCustomer(CUSTOMER_ACCOUNT);
    setStep(1);
    setFurthest(1);
    setSubmitted(false);
    setAppointment(null);
    setCartOpen(false);
  }

  const cat = SERVICES[activeCategory];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#070C1D] text-[#242638]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .f-display { font-family: 'Fraunces', serif; }
        .f-body { font-family: 'Inter', sans-serif; }
        .f-mono { font-family: 'IBM Plex Mono', monospace; }
        @keyframes driftA { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.08); } }
        @keyframes driftB { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-35px,25px) scale(1.05); } }
        @keyframes driftC { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(25px,35px) scale(1.1); } }
        .scrollbar-thin::-webkit-scrollbar { height: 6px; width: 6px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(196,163,90,0.4); border-radius: 999px; }
      `}</style>

      {/* ambient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#C4175A]/25 blur-[110px]" style={{ animation: "driftA 24s ease-in-out infinite" }} />
        <div className="absolute top-1/4 -right-28 w-[28rem] h-[28rem] rounded-full bg-[#C4A35A]/25 blur-[100px]" style={{ animation: "driftB 28s ease-in-out infinite" }} />
        <div className="absolute bottom-[-6rem] left-1/4 w-[30rem] h-[30rem] rounded-full bg-[#101C47]/70 blur-[100px]" style={{ animation: "driftC 32s ease-in-out infinite" }} />
        <div className="absolute bottom-10 right-10 w-[20rem] h-[20rem] rounded-full bg-[#E0407F]/15 blur-[90px]" style={{ animation: "driftA 20s ease-in-out infinite reverse" }} />
      </div>

      {/* giant wordmark, behind everything, cropped at the bottom edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[-3vw] flex justify-center z-0 select-none">
        <span
          className="f-display font-semibold tracking-tight leading-none bg-gradient-to-b from-white/[0.09] to-white/0 bg-clip-text text-transparent"
          style={{ fontSize: "20vw" }}
        >
          {BRAND_NAME}
        </span>
      </div>

      {/* rail navigation */}
      <nav className="fixed z-30 top-4 left-1/2 -translate-x-1/2 md:left-8 md:top-1/2 md:-translate-x-0 md:-translate-y-1/2 flex flex-row md:flex-col items-center gap-2 md:gap-5 px-3 py-2.5 md:px-3 md:py-6 rounded-full bg-white/[0.07] backdrop-blur-2xl border border-white/15 shadow-2xl">
        {STEPS.map((s, i) => {
          const StepIcon = s.icon;
          const isActive = step === s.id;
          const isDone = furthest > s.id || (s.id === 6 && submitted);
          const locked = s.id > furthest;
          return (
            <React.Fragment key={s.id}>
              <button
                onClick={() => goTo(s.id)}
                disabled={locked}
                className={`group relative flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full transition-all duration-300
                  ${isActive ? "bg-gradient-to-br from-[#C4175A] to-[#E0407F] shadow-[0_0_18px_rgba(196,23,90,0.7)] scale-110" : ""}
                  ${!isActive && isDone ? "bg-[#C4A35A]/90" : ""}
                  ${!isActive && !isDone && !locked ? "bg-white/10 hover:bg-white/20" : ""}
                  ${locked ? "bg-white/5 cursor-not-allowed" : "cursor-pointer"}
                `}
                title={s.label}
              >
                {isDone && !isActive ? (
                  <Check className="w-4 h-4 text-[#0A1535]" />
                ) : (
                  <StepIcon className={`w-4 h-4 ${isActive ? "text-white" : locked ? "text-white/25" : "text-white/70"}`} />
                )}
                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 md:left-12 md:translate-x-0 top-11 md:top-1/2 md:-translate-y-1/2 whitespace-nowrap text-[10px] f-body tracking-wide text-white/0 group-hover:text-white/70 transition-colors">
                  {s.label}
                </span>
              </button>
              {i < STEPS.length - 1 && (
                <div className={`h-[2px] w-5 md:h-5 md:w-[2px] rounded-full ${furthest > s.id ? "bg-[#C4A35A]" : "bg-white/15"}`} />
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* cart button */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed z-30 top-4 right-4 md:top-8 md:right-8 flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full bg-white/[0.08] backdrop-blur-2xl border border-white/15 shadow-2xl text-white hover:bg-white/[0.14] transition-colors"
      >
        <span className="relative">
          <ShoppingBag className="w-4.5 h-4.5 w-[18px] h-[18px] text-[#C4A35A]" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#C4175A] text-[10px] f-mono flex items-center justify-center">
              {cart.length}
            </span>
          )}
        </span>
        <span className="f-mono text-xs">{cart.length ? money(cartPrice) + (cartHasVariable ? "+" : "") : "Empty"}</span>
      </button>

      {/* cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <div className="absolute inset-0 bg-[#070C1D]/70 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="relative w-full max-w-sm h-full bg-white/95 backdrop-blur-2xl border-l border-white/60 shadow-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="f-display text-xl text-[#0A1535]">Your selection</h3>
              <button onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#ECEAF0]">
                <X className="w-4 h-4 text-[#7C7E8C]" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="f-body text-sm text-[#7C7E8C]">No services added yet. Browse the catalog and tap a service to add it here.</p>
            ) : (
              <div className="flex-1 overflow-y-auto scrollbar-thin space-y-3 pr-1">
                {cart.map((c) => (
                  <div key={c.id} className="rounded-2xl border border-[#ECEAF0] bg-white p-3.5 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#C4A35A] f-body font-medium">{c.sub || c.category}</p>
                      <p className="f-body text-sm text-[#242638] font-medium mt-0.5">{c.name}</p>
                      <p className="f-mono text-xs text-[#7C7E8C] mt-1">{formatDuration(c.duration)} · {c.priceLabel}</p>
                    </div>
                    <button onClick={() => removeFromCart(c.id)} className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#FAF8F5]">
                      <X className="w-3.5 h-3.5 text-[#7C7E8C]" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-5 mt-5 border-t border-dashed border-[#ECEAF0]">
              <div className="flex justify-between f-body text-sm text-[#7C7E8C] mb-1">
                <span>Total duration</span>
                <span className="f-mono text-[#242638]">{formatDuration(cartDuration)}</span>
              </div>
              <div className="flex justify-between f-body text-sm text-[#7C7E8C] mb-4">
                <span>Total price</span>
                <span className="f-mono text-[#242638]">{money(cartPrice)}{cartHasVariable ? "+" : ""}</span>
              </div>
              <button
                onClick={() => {
                  setCartOpen(false);
                  if (step === 1) advance();
                }}
                disabled={cart.length === 0}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#C4175A] to-[#E0407F] text-white f-body text-sm font-medium disabled:opacity-40 shadow-lg shadow-[#C4175A]/30"
              >
                {step === 1 ? "Continue" : "Done"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* main panel */}
      <main className="relative z-10 flex items-center justify-center min-h-screen px-4 py-28 md:py-16 md:pl-36 md:pr-10">
        <div className="relative w-full max-w-3xl">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[3rem] bg-[#C4A35A]/10 border border-[#C4A35A]/25 rotate-1" />
          <div className="relative rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-3xl rounded-bl-3xl bg-white/85 backdrop-blur-2xl border border-white/70 shadow-2xl p-6 md:p-11 -rotate-[0.6deg]">
            <div className="rotate-[0.6deg]">
              {/* ---------------- STEP 1: SERVICE ---------------- */}
              {step === 1 && (
                <div>
                  <Eyebrow n="01" label="Choose your services" />
                  <div className="flex gap-2.5 overflow-x-auto scrollbar-thin pb-2 mb-6 -mx-1 px-1">
                    {CATEGORY_ORDER.map((key) => {
                      const c = SERVICES[key];
                      const CIcon = c.icon;
                      const isActive = activeCategory === key;
                      return (
                        <button
                          key={key}
                          onClick={() => {
                            setActiveCategory(key);
                            setActiveSub(c.hasSub ? Object.keys(c.sub)[0] : null);
                          }}
                          className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl border f-body text-sm transition-all
                            ${isActive
                              ? "bg-[#0A1535] border-[#0A1535] text-white shadow-lg"
                              : "bg-white border-[#ECEAF0] text-[#242638] hover:border-[#C4A35A]/50"}`}
                        >
                          <CIcon className={`w-4 h-4 ${isActive ? "text-[#C4A35A]" : "text-[#C4175A]"}`} />
                          {c.label}
                        </button>
                      );
                    })}
                  </div>

                  {cat.hasSub && (
                    <div className="flex gap-2 flex-wrap mb-5">
                      {Object.keys(cat.sub).map((subKey) => (
                        <button
                          key={subKey}
                          onClick={() => setActiveSub(subKey)}
                          className={`px-3.5 py-1.5 rounded-full text-xs f-body tracking-wide uppercase transition-colors
                            ${activeSub === subKey
                              ? "bg-[#C4175A] text-white"
                              : "bg-[#FAF8F5] text-[#7C7E8C] hover:text-[#242638] border border-[#ECEAF0]"}`}
                        >
                          {subKey}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[26rem] overflow-y-auto scrollbar-thin pr-1">
                    {(cat.hasSub ? cat.sub[activeSub] : cat.items).length === 0 && (
                      <div className="sm:col-span-2 rounded-2xl border border-dashed border-[#ECEAF0] py-10 text-center">
                        <p className="f-body text-sm text-[#7C7E8C]">Pricing for {activeSub} is coming soon — check back shortly.</p>
                      </div>
                    )}
                    {(cat.hasSub ? cat.sub[activeSub] : cat.items).map((it, idx) => (
                      <ServiceCard
                        key={idx}
                        item={it}
                        onAdd={() => addToCart(activeCategory, activeSub, it)}
                      />
                    ))}
                  </div>

                  {cat === SERVICES.hair && (
                    <div className="mt-5 rounded-2xl border border-dashed border-[#C4A35A]/50 bg-[#FAF8F5] p-4">
                      <p className="f-body text-xs text-[#7C7E8C] mb-2">Don't see what you want? Tell us and we'll confirm price & timing in-studio.</p>
                      <div className="flex gap-2">
                        <input
                          value={customText}
                          onChange={(e) => setCustomText(e.target.value)}
                          placeholder="e.g. Feed-in braids with curly ends"
                          className="flex-1 f-body text-sm px-3.5 py-2.5 rounded-xl border border-[#ECEAF0] bg-white focus:outline-none focus:border-[#C4175A]"
                        />
                        <button
                          onClick={addCustomRequest}
                          className="px-4 rounded-xl bg-[#0A1535] text-white text-sm f-body flex items-center gap-1"
                        >
                          <Plus className="w-4 h-4" /> Add
                        </button>
                      </div>
                    </div>
                  )}

                  <StepFooter canAdvance={canAdvance()} onNext={advance} nextLabel="Continue to date" />
                </div>
              )}

              {/* ---------------- STEP 2: DATE ---------------- */}
              {step === 2 && (
                <div>
                  <Eyebrow n="02" label="Pick a date" />
                  <p className="f-body text-sm text-[#7C7E8C] mb-6">Open Tuesday – Saturday, 9:00 AM – 8:00 PM.</p>
                  <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-3">
                    {dateList.map((d) => {
                      const disabled = CLOSED_DAYS.includes(d.getDay());
                      const isSelected = selectedDate && dateKey(selectedDate) === dateKey(d);
                      return (
                        <button
                          key={dateKey(d)}
                          disabled={disabled}
                          onClick={() => {
                            setSelectedDate(d);
                            setSelectedTime(null);
                          }}
                          className={`relative shrink-0 w-[4.5rem] py-4 rounded-2xl border f-body text-center transition-all
                            ${isSelected ? "bg-gradient-to-b from-[#C4175A] to-[#E0407F] border-transparent text-white shadow-lg scale-105" : ""}
                            ${!isSelected && !disabled ? "bg-white border-[#ECEAF0] hover:border-[#C4A35A]" : ""}
                            ${disabled ? "bg-[#FAF8F5] border-[#ECEAF0] text-[#7C7E8C]/50 cursor-not-allowed" : ""}
                          `}
                        >
                          <p className="text-[10px] uppercase tracking-wider opacity-70">{d.toLocaleDateString("en-US", { weekday: "short" })}</p>
                          <p className="text-xl font-semibold mt-0.5">{d.getDate()}</p>
                          <p className="text-[10px] uppercase tracking-wider opacity-70">{d.toLocaleDateString("en-US", { month: "short" })}</p>
                          {disabled && <div className="absolute inset-0 flex items-center justify-center"><div className="w-full h-[1px] bg-[#7C7E8C]/30 rotate-[20deg]" /></div>}
                        </button>
                      );
                    })}
                  </div>
                  <StepFooter canAdvance={canAdvance()} onNext={advance} onBack={back} nextLabel="Continue to time" />
                </div>
              )}

              {/* ---------------- STEP 3: TIME ---------------- */}
              {step === 3 && (
                <div>
                  <Eyebrow n="03" label="Pick a time" />
                  <p className="f-body text-sm text-[#7C7E8C] mb-6">
                    Showing slots that fit your total booking time of <span className="f-mono text-[#242638]">{formatDuration(cartDuration)}</span>.
                  </p>
                  {["Morning", "Afternoon", "Evening"].map((period) => {
                    const inPeriod = timeSlots.filter((s) => {
                      if (period === "Morning") return s.minute < 12 * 60;
                      if (period === "Afternoon") return s.minute >= 12 * 60 && s.minute < 17 * 60;
                      return s.minute >= 17 * 60;
                    });
                    if (inPeriod.length === 0) return null;
                    return (
                      <div key={period} className="mb-5">
                        <p className="text-[10px] uppercase tracking-wider text-[#C4A35A] f-body font-medium mb-2.5">{period}</p>
                        <div className="flex flex-wrap gap-2">
                          {inPeriod.map((s) => (
                            <button
                              key={s.minute}
                              disabled={!s.available}
                              onClick={() => setSelectedTime(s.label)}
                              className={`px-4 py-2 rounded-full text-sm f-mono border transition-all
                                ${selectedTime === s.label ? "bg-[#0A1535] border-[#0A1535] text-white" : ""}
                                ${selectedTime !== s.label && s.available ? "bg-white border-[#ECEAF0] hover:border-[#C4175A] text-[#242638]" : ""}
                                ${!s.available ? "bg-[#FAF8F5] border-[#ECEAF0] text-[#7C7E8C]/40 line-through cursor-not-allowed" : ""}
                              `}
                            >
                              {s.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  <StepFooter canAdvance={canAdvance()} onNext={advance} onBack={back} nextLabel="Continue to details" />
                </div>
              )}

              {/* ---------------- STEP 4: DETAILS ---------------- */}
              {step === 4 && (
                <div>
                  <Eyebrow n="04" label="Your details" />
                  <p className="f-body text-sm text-[#7C7E8C] mb-6">Pulled from your account — no need to retype it.</p>
                  <div className="space-y-3">
                    <LockedField label="Full name" value={customer.name} />
                    <LockedField label="Email" value={customer.email} />
                    <div className="rounded-2xl border border-[#ECEAF0] bg-white p-4">
                      <label className="text-[10px] uppercase tracking-wider text-[#7C7E8C] f-body">Phone number</label>
                      <input
                        value={customer.phone}
                        onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                        placeholder="e.g. 0803 123 4567"
                        className="w-full mt-1.5 f-body text-sm text-[#242638] focus:outline-none placeholder:text-[#7C7E8C]/50"
                      />
                    </div>
                    {!customer.phone.trim() && (
                      <p className="text-xs text-[#C4175A] f-body">We don't have a phone number on file — please add one to continue.</p>
                    )}
                  </div>
                  <StepFooter canAdvance={canAdvance()} onNext={advance} onBack={back} nextLabel="Continue to notes" />
                </div>
              )}

              {/* ---------------- STEP 5: NOTES ---------------- */}
              {step === 5 && (
                <div>
                  <Eyebrow n="05" label="Anything we should know?" />
                  <p className="f-body text-sm text-[#7C7E8C] mb-6">Optional — style preferences, references, allergies.</p>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={5}
                    placeholder="e.g. I'd like to try a slightly shorter length this time..."
                    className="w-full rounded-2xl border border-[#ECEAF0] bg-white p-4 f-body text-sm text-[#242638] focus:outline-none focus:border-[#C4175A] placeholder:text-[#7C7E8C]/50 resize-none"
                  />
                  <StepFooter canAdvance={canAdvance()} onNext={advance} onBack={back} nextLabel="Review summary" />
                </div>
              )}

              {/* ---------------- STEP 6: SUMMARY ---------------- */}
              {step === 6 && (
                <div>
                  <Eyebrow n="06" label="Your appointment" />
                  <div className="rounded-2xl border border-[#ECEAF0] bg-white p-5 f-mono text-sm text-[#242638]">
                    {cart.map((c, i) => (
                      <div key={c.id}>
                        <div className="flex justify-between py-2">
                          <div>
                            <p>{c.name}</p>
                            <p className="text-[11px] text-[#7C7E8C]">{formatDuration(c.duration)}</p>
                          </div>
                          <p>{c.priceLabel}</p>
                        </div>
                        {i < cart.length - 1 && <div className="border-t border-dashed border-[#ECEAF0]" />}
                      </div>
                    ))}
                    <div className="border-t border-[#242638]/20 mt-2 pt-3 space-y-1.5">
                      <div className="flex justify-between"><span className="text-[#7C7E8C]">Date</span><span>{selectedDate?.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span></div>
                      <div className="flex justify-between"><span className="text-[#7C7E8C]">Time</span><span>{selectedTime}</span></div>
                      <div className="flex justify-between"><span className="text-[#7C7E8C]">Total duration</span><span>{formatDuration(cartDuration)}</span></div>
                      <div className="flex justify-between text-base font-semibold pt-1"><span>Total</span><span>{money(cartPrice)}{cartHasVariable ? "+" : ""}</span></div>
                    </div>
                    {cartHasVariable && <p className="text-[11px] text-[#C4A35A] mt-3">Some prices/durations are confirmed in-studio.</p>}
                    {notes && <p className="text-[11px] text-[#7C7E8C] mt-3 italic">"{notes}"</p>}
                  </div>
                  <button
                    onClick={submitAppointment}
                    className="w-full mt-6 py-3.5 rounded-full bg-gradient-to-r from-[#C4175A] to-[#E0407F] text-white f-body text-sm font-semibold shadow-lg shadow-[#C4175A]/30 flex items-center justify-center gap-2"
                  >
                    Request Appointment <ArrowRight className="w-4 h-4" />
                  </button>
                  <button onClick={back} className="w-full mt-3 py-2 text-xs f-body text-[#7C7E8C] flex items-center justify-center gap-1">
                    <ArrowLeft className="w-3 h-3" /> Back
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* ---------------- CONFIRMATION TICKET ---------------- */}
      {submitted && appointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070C1D]/85 backdrop-blur-md">
          <div className="relative w-full max-w-sm">
            <div className="rounded-[2rem] bg-white shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-br from-[#0A1535] to-[#101C47] p-6 text-center">
                <p className="f-body text-[10px] uppercase tracking-[0.2em] text-[#C4A35A]">{BRAND_NAME}</p>
                <p className="f-display text-lg text-white mt-1">Appointment requested</p>
                <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#C4A35A]/20 border border-[#C4A35A]/40 text-[#C4A35A] text-xs f-mono">
                  {appointment.status}
                </span>
              </div>
              <div className="relative py-2">
                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#070C1D]" />
                <div className="absolute -right-3 top-0 w-6 h-6 rounded-full bg-[#070C1D]" />
                <div className="border-t border-dashed border-[#ECEAF0] mx-6" />
              </div>
              <div className="p-6 f-mono text-xs text-[#242638] space-y-2.5">
                <Row label="Appointment ID" value={appointment.id} />
                <Row label="Reference" value={appointment.reference} />
                <Row label="Date" value={appointment.date?.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} />
                <Row label="Time" value={appointment.time} />
                <Row label="Duration" value={formatDuration(appointment.duration)} />
                <Row label="Total" value={money(appointment.price) + (appointment.hasVariablePricing ? "+" : "")} />
                <div className="border-t border-dashed border-[#ECEAF0] pt-2.5">
                  {appointment.services.map((s) => (
                    <p key={s.id} className="text-[#7C7E8C] py-0.5">• {s.name}</p>
                  ))}
                </div>
                <Row label="Created" value={appointment.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} />
              </div>
            </div>
            <button
              onClick={resetAll}
              className="w-full mt-4 py-3 rounded-full bg-white/10 border border-white/20 text-white f-body text-sm backdrop-blur-xl"
            >
              Book another appointment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------- small pieces ---------------------------- */

function Eyebrow({ n, label }) {
  return (
    <div className="flex items-baseline gap-3 mb-1">
      <span className="f-mono text-xs text-[#C4A35A]">{n}</span>
      <h2 className="f-display text-2xl md:text-[1.75rem] text-[#0A1535]">{label}</h2>
    </div>
  );
}

function StepFooter({ canAdvance, onNext, onBack, nextLabel }) {
  return (
    <div className="flex items-center justify-between mt-7">
      {onBack ? (
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs f-body text-[#7C7E8C] hover:text-[#242638]">
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
      ) : <span />}
      <button
        onClick={onNext}
        disabled={!canAdvance}
        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A1535] text-white f-body text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#101C47] transition-colors"
      >
        {nextLabel} <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function LockedField({ label, value }) {
  return (
    <div className="rounded-2xl border border-[#ECEAF0] bg-[#FAF8F5] p-4 flex items-center justify-between">
      <div>
        <label className="text-[10px] uppercase tracking-wider text-[#7C7E8C] f-body">{label}</label>
        <p className="f-body text-sm text-[#242638] mt-0.5">{value}</p>
      </div>
      <Lock className="w-3.5 h-3.5 text-[#7C7E8C]/60" />
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-[#7C7E8C]">{label}</span>
      <span className="text-[#242638]">{value}</span>
    </div>
  );
}

function ServiceCard({ item, onAdd }) {
  return (
    <div className="rounded-2xl border border-[#ECEAF0] bg-white p-3.5 flex gap-3 hover:border-[#C4A35A]/60 transition-colors">
      <div className="w-16 h-16 shrink-0 rounded-xl border-2 border-dashed border-[#ECEAF0] bg-[#FAF8F5] flex items-center justify-center">
        <ImageIcon className="w-5 h-5 text-[#7C7E8C]/40" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="f-body text-sm text-[#242638] font-medium leading-snug">{item.name}</p>
        <p className="f-mono text-[11px] text-[#7C7E8C] mt-1">{formatDuration(item.duration)}</p>
        <div className="flex items-center justify-between mt-2">
          <p className="f-mono text-sm text-[#C4175A] font-semibold">{item.priceLabel}</p>
          <button
            onClick={onAdd}
            className="w-7 h-7 rounded-full bg-[#0A1535] flex items-center justify-center hover:bg-[#C4175A] transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
        {item.note && <p className="text-[10px] text-[#C4A35A] mt-1">{item.note}</p>}
      </div>
    </div>
  );
}