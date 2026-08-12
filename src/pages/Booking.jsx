import React, { useEffect, useMemo, useState } from "react";
import {
  Scissors,
  Sparkles,
  Eye,
  Footprints,
  Check,
  CalendarDays,
  Clock3,
  User,
  MessageSquare,
  ArrowRight,
  ClipboardCheck,
  ChevronDown,
} from "lucide-react";
import logo from "../assets/logo.png";

/* ============================================================================
   BRAND TOKENS
   Ink navy for text, rose for the one strong action color, gold as a quiet
   accent line — kept deliberately restrained so the form reads as a form,
   not a spectacle.
============================================================================ */
const INK = "#0A1535";
const ROSE = "#C4175A";
const GOLD = "#C4A35A";
const BORDER = "#E9E6DE";
const MUTED = "#6B6E7C";

const money = (n) => `₦${n.toLocaleString("en-NG")}`;

/* ============================================================================
   SERVICES DATA MODEL
   ----------------------------------------------------------------------------
   Everything below (categories → subcategories → items) is plain data, not
   hard-coded markup. Every category, subcategory, and item has a stable
   string `id`. This is intentional so that, once an Admin area exists, it
   can perform CRUD without ever touching this file:

     - ADD an item     -> push a new item object into a subcategory's `items`
     - EDIT an item     -> find it by `id` and change name / price / duration
                            / image / priceLabel / isVariable
     - DELETE an item   -> remove it from `items` by `id`
     - ADD/EDIT/DELETE  -> same pattern one level up for subcategories, and
       a subcategory/category   one level up again for categories

   The helper functions near the bottom of this section (getServices,
   saveServices, addItem, updateItem, deleteItem, addSubcategory,
   deleteSubcategory, addCategory, deleteCategory) are the exact functions
   an Admin screen should import and call — they already handle persistence.

   Data currently persists to localStorage (STORAGE_KEY) so edits survive a
   refresh. When a real backend/database is ready, swap the body of
   getServices/saveServices for API calls — nothing else in this file needs
   to change, because the rest of the component only ever talks to those
   two functions.

   Images are placeholder photos (deterministic per item so they don't
   change on every reload). Replace `image` on any item from the future
   admin panel with a real product photo URL.
============================================================================ */

const STORAGE_KEY = "setbeauty_services_v1";

// Maps a stored icon name (string, safe to persist/JSON) to the actual
// lucide-react component used for rendering.
const ICONS = { Scissors, Sparkles, Eye, Footprints };

const placeholderImage = (seed) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/300/300`;

const mkItem = (id, name, price, duration, opts = {}) => ({
  id,
  name,
  price,
  duration,
  priceLabel: opts.priceLabel || money(price),
  isVariable: !!opts.isVariable,
  image: opts.image || placeholderImage(id),
});

const DEFAULT_SERVICES = [
  {
    id: "hair",
    label: "Hair",
    icon: "Scissors",
    subcategories: [
      {
        id: "styling",
        label: "Styling",
        items: [
          mkItem("hair-installation", "Installation", 38000, 180),
          mkItem("hair-360-installation", "360 Installation", 73000, 240),
          mkItem("hair-ponytail-basic", "Ponytail (Basic)", 28000, 90),
          mkItem("hair-frontal-ponytail", "Frontal Ponytail", 48000, 120),
          mkItem("hair-basic-sewin", "Basic Sew-in", 28000, 90),
          mkItem("hair-wig-styling", "Wig Styling (Curling)", 18000, 60),
        ],
      },
      {
        id: "coloring",
        label: "Coloring",
        items: [
          mkItem("hair-bleaching", "Hair Bleaching", 10000, 60),
          mkItem("hair-dye", "Hair Dye", 25000, 90),
          mkItem("hair-black-colour", "Black Colour", 15000, 60),
        ],
      },
      {
        id: "relaxing",
        label: "Relaxing",
        items: [
          mkItem("hair-without-relaxer", "Without Relaxer", 4500, 45),
          mkItem("hair-with-our-relaxer", "With Our Relaxer", 7000, 60),
          mkItem(
            "hair-texturizing",
            "Texturizing With Our Product",
            12000,
            75,
            { priceLabel: "From ₦12,000", isVariable: true }
          ),
        ],
      },
      {
        id: "braiding",
        label: "Braiding",
        items: [
          mkItem("hair-cornrow-10", "Cornrow (10 Cornrows)", 5000, 60),
          mkItem(
            "hair-wash-cornrows-10",
            "Wash & Cornrows (10 Cornrows)",
            10000,
            90
          ),
          mkItem(
            "hair-natural-wash-blowdry",
            "Natural Wash & Blow Dry",
            18000,
            90
          ),
        ],
      },
    ],
  },
  {
    id: "mani-pedi",
    label: "Manicure & Pedicure",
    icon: "Sparkles",
    subcategories: [
      {
        id: "manicure",
        label: "Manicure",
        items: [mkItem("mp-manicure-classic", "Classic Manicure", 10000, 45)],
      },
      {
        id: "pedicure",
        label: "Pedicure",
        items: [
          mkItem("mp-pedicure-basic", "Pedicure — Basic", 15000, 45),
          mkItem("mp-pedicure-classic", "Pedicure — Classic", 20000, 60),
          mkItem("mp-pedicure-gel", "Pedicure — Gel", 22000, 75),
          mkItem("mp-pedicure-jelly", "Pedicure — Jelly", 20000, 60),
        ],
      },
    ],
  },
  {
    id: "nails",
    label: "Nails",
    icon: "Sparkles",
    subcategories: [
      {
        id: "nail-art",
        label: "Nail Art & Acrylics",
        items: [
          mkItem(
            "nails-acrylic-short-design",
            "Acrylic Short (with design on every finger)",
            23000,
            90
          ),
          mkItem(
            "nails-gel-stickon-design",
            "Gel Stick-on (with design)",
            18000,
            75
          ),
          mkItem("nails-gel-polish-toes", "Gel Polish (Toes)", 7000, 40),
          mkItem("nails-plain-acrylic-short", "Plain Acrylic Short", 18000, 60),
          mkItem("nails-acrylic-toe-plain", "Acrylic Toe (Plain)", 12000, 45),
          mkItem(
            "nails-acrylic-plain-medium",
            "Acrylic Plain (Medium)",
            21000,
            90
          ),
          mkItem(
            "nails-gel-polish-medium-french",
            "Gel Polish Medium (with French Tip)",
            21000,
            75
          ),
          mkItem(
            "nails-gel-polish-natural",
            "Gel Polish (Natural Fingers)",
            8000,
            30
          ),
        ],
      },
    ],
  },
  {
    id: "lashes",
    label: "Lashes",
    icon: "Eye",
    subcategories: [
      {
        id: "extensions",
        label: "Extensions",
        items: [
          mkItem("lashes-normal-classic", "Normal Classic Lash", 20000, 60),
          mkItem("lashes-normal-hybrid", "Normal Hybrid Lash", 30000, 75),
          mkItem("lashes-wispy-hybrid", "Wispy Hybrid Lash", 35000, 90),
          mkItem("lashes-cat-eye-hybrid", "Cat Eye Hybrid Lash", 35000, 90),
        ],
      },
    ],
  },
  {
    id: "feet",
    label: "Foot Care",
    icon: "Footprints",
    subcategories: [
      {
        id: "care",
        label: "Care",
        items: [
          mkItem("feet-callus-removal", "Callus Removal", 9000, 30),
          mkItem("feet-massage-soak", "Foot Massage & Soak", 12000, 40),
        ],
      },
    ],
  },
];

/* ---------------------- data access / admin CRUD helpers ---------------------- */
/* These are the only functions a future Admin screen needs to import.       */

function getServices() {
  if (typeof window === "undefined") return DEFAULT_SERVICES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SERVICES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) return parsed;
    return DEFAULT_SERVICES;
  } catch {
    return DEFAULT_SERVICES;
  }
}

function saveServices(services) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
  } catch {
    // Storage unavailable (private browsing, quota, etc.) — fail silently,
    // the in-memory state still reflects the change for this session.
  }
}

function updateItem(services, categoryId, subId, itemId, changes) {
  const next = services.map((cat) => {
    if (cat.id !== categoryId) return cat;
    return {
      ...cat,
      subcategories: cat.subcategories.map((sub) => {
        if (sub.id !== subId) return sub;
        return {
          ...sub,
          items: sub.items.map((it) =>
            it.id === itemId ? { ...it, ...changes } : it
          ),
        };
      }),
    };
  });
  saveServices(next);
  return next;
}

function addItem(services, categoryId, subId, newItem) {
  const next = services.map((cat) => {
    if (cat.id !== categoryId) return cat;
    return {
      ...cat,
      subcategories: cat.subcategories.map((sub) =>
        sub.id === subId
          ? { ...sub, items: [...sub.items, newItem] }
          : sub
      ),
    };
  });
  saveServices(next);
  return next;
}

function deleteItem(services, categoryId, subId, itemId) {
  const next = services.map((cat) => {
    if (cat.id !== categoryId) return cat;
    return {
      ...cat,
      subcategories: cat.subcategories.map((sub) =>
        sub.id === subId
          ? { ...sub, items: sub.items.filter((it) => it.id !== itemId) }
          : sub
      ),
    };
  });
  saveServices(next);
  return next;
}

function addSubcategory(services, categoryId, newSub) {
  const next = services.map((cat) =>
    cat.id === categoryId
      ? { ...cat, subcategories: [...cat.subcategories, newSub] }
      : cat
  );
  saveServices(next);
  return next;
}

function deleteSubcategory(services, categoryId, subId) {
  const next = services.map((cat) =>
    cat.id === categoryId
      ? {
          ...cat,
          subcategories: cat.subcategories.filter((s) => s.id !== subId),
        }
      : cat
  );
  saveServices(next);
  return next;
}

function addCategory(services, newCategory) {
  const next = [...services, newCategory];
  saveServices(next);
  return next;
}

function deleteCategory(services, categoryId) {
  const next = services.filter((c) => c.id !== categoryId);
  saveServices(next);
  return next;
}

// Categories that should present their subcategories as a real <select>
// dropdown instead of pill tabs. Everything else keeps the pill-tab style.
const DROPDOWN_CATEGORIES = ["mani-pedi"];

// Studio hours: Tue–Sat, 9:00 AM – 8:00 PM
const OPEN_MINUTE = 9 * 60;
const CLOSE_MINUTE = 20 * 60;
const CLOSED_DAYS = [0, 1]; // Sun, Mon
const TODAY = "2026-08-10";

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

// Stands in for real availability data the backend will eventually own.
function bookedRangesForDate(dateStr) {
  const rand = mulberry32(seedFromString(dateStr));
  const ranges = [];
  const count = 2 + Math.floor(rand() * 2);
  for (let i = 0; i < count; i++) {
    const startSlot =
      OPEN_MINUTE +
      Math.floor(rand() * ((CLOSE_MINUTE - OPEN_MINUTE) / 30)) * 30;
    const len = [30, 60, 90][Math.floor(rand() * 3)];
    ranges.push([startSlot, Math.min(startSlot + len, CLOSE_MINUTE)]);
  }
  return ranges;
}

function minuteTo12h(min) {
  const h24 = Math.floor(min / 60);
  const m = min % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${period}`;
}

function buildTimeSlots(dateStr, totalDuration) {
  if (!dateStr) return [];
  const booked = bookedRangesForDate(dateStr);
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

function isClosedDay(dateStr) {
  if (!dateStr) return false;
  const d = new Date(`${dateStr}T00:00:00`);
  return CLOSED_DAYS.includes(d.getDay());
}

function genId(prefix, len = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < len; i++)
    out += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${out}`;
}

function serviceKey(categoryId, subId, itemId) {
  return `${categoryId}|${subId}|${itemId}`;
}

/* ============================================================================
   COMPONENT
============================================================================ */

export default function BookingPage() {
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [activeCategory, setActiveCategory] = useState("hair");
  const [activeSub, setActiveSub] = useState("styling");
  const [selected, setSelected] = useState({}); // key -> service data

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [customer, setCustomer] = useState(CUSTOMER_ACCOUNT);
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [appointment, setAppointment] = useState(null);
  const [touched, setTouched] = useState(false);

  // Load services once on mount (picks up any admin edits saved earlier).
  useEffect(() => {
    setServices(getServices());
  }, []);

  const cart = useMemo(() => Object.values(selected), [selected]);
  const cartDuration = useMemo(
    () => cart.reduce((sum, c) => sum + (c.duration ?? 30), 0),
    [cart]
  );
  const cartPrice = useMemo(
    () => cart.reduce((sum, c) => sum + (c.price ?? 0), 0),
    [cart]
  );
  const hasVariable = cart.some((c) => c.isVariable || c.duration == null);

  const dateClosed = isClosedDay(date);
  const timeSlots = useMemo(
    () => (date && !dateClosed ? buildTimeSlots(date, cartDuration || 30) : []),
    [date, dateClosed, cartDuration]
  );
  const availableSlots = timeSlots.filter((s) => s.available);

  const cat = services.find((c) => c.id === activeCategory) || services[0];
  const activeSubcategory =
    cat?.subcategories.find((s) => s.id === activeSub) ||
    cat?.subcategories[0];
  const isDropdownCategory = DROPDOWN_CATEGORIES.includes(cat?.id);

  function toggleService(categoryId, subId, it) {
    const key = serviceKey(categoryId, subId, it.id);
    setSelected((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        const category = services.find((c) => c.id === categoryId);
        const sub = category?.subcategories.find((s) => s.id === subId);
        next[key] = {
          key,
          category: category?.label,
          sub: sub?.label,
          name: it.name,
          price: it.price,
          priceLabel: it.priceLabel,
          duration: it.duration,
          isVariable: it.isVariable,
          image: it.image,
        };
      }
      return next;
    });
  }

  const isValid =
    cart.length > 0 &&
    !!date &&
    !dateClosed &&
    !!time &&
    customer.phone.trim().length > 0;

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;
    const record = {
      id: genId("APT"),
      reference: genId("REF", 8),
      customer,
      services: cart,
      date,
      time,
      duration: cartDuration,
      price: cartPrice,
      hasVariable,
      notes: notes.trim() || null,
      status: "Pending",
    };
    setAppointment(record);
    setSubmitted(true);
  }

  function resetAll() {
    setSelected({});
    setDate("");
    setTime("");
    setNotes("");
    setCustomer(CUSTOMER_ACCOUNT);
    setSubmitted(false);
    setAppointment(null);
    setTouched(false);
  }

  return (
    <div className="min-h-screen w-full bg-transparent flex items-start md:items-center justify-center px-4 py-10 md:py-16">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .f-display { font-family: 'Fraunces', serif; }
        .f-body { font-family: 'Inter', sans-serif; }
        .f-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div className="w-full max-w-xl">
        {/* ---------------- Logo header ---------------- */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="relative">
            <div
              className="absolute inset-0 blur-2xl opacity-40 rounded-full"
              style={{ background: `radial-gradient(circle, ${GOLD}55, transparent 70%)` }}
            />
            <img
              src={logo}
              alt="SET Beauty Studio"
              className="relative h-16 sm:h-20 w-auto object-contain select-none"
              draggable={false}
            />
          </div>
          <div
            className="mt-4 h-[2px] w-14 rounded-full"
            style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
          />
          {!submitted ? (
            <>
              <h1 className="f-display text-2xl sm:text-3xl mt-4" style={{ color: INK }}>
                Book Your Appointment
              </h1>
              <p className="f-body text-sm mt-1.5" style={{ color: MUTED }}>
                Choose your services, pick a date and time, and we'll confirm shortly.
              </p>
            </>
          ) : (
            <>
              <h1 className="f-display text-2xl sm:text-3xl mt-4" style={{ color: INK }}>
                Appointment requested
              </h1>
              <p className="f-body text-sm mt-1.5" style={{ color: MUTED }}>
                We'll reach out to confirm — keep your reference number handy.
              </p>
            </>
          )}
        </div>

        {/* ---------------- Card ---------------- */}
        <div
          className="rounded-[1.75rem] bg-white/90 backdrop-blur-sm p-6 sm:p-9 shadow-[0_20px_60px_-25px_rgba(10,21,53,0.35)]"
          style={{ border: `1px solid ${BORDER}` }}
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-9">
              {/* ---------------- Services ---------------- */}
              <section>
                <SectionLabel icon={Scissors} text="Services" />

                <div className="flex gap-2 overflow-x-auto pb-1 mb-4 -mx-1 px-1">
                  {services.map((c) => {
                    const CIcon = ICONS[c.icon] || Sparkles;
                    const isActive = activeCategory === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setActiveCategory(c.id);
                          setActiveSub(c.subcategories[0]?.id);
                        }}
                        className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full f-body text-sm transition-colors"
                        style={
                          isActive
                            ? { background: INK, color: "#fff" }
                            : { background: "#F7F5F0", color: INK, border: `1px solid ${BORDER}` }
                        }
                      >
                        <CIcon className="w-3.5 h-3.5" style={{ color: isActive ? GOLD : ROSE }} />
                        {c.label}
                      </button>
                    );
                  })}
                </div>

                {/* Sub-category selector: a real dropdown for categories like
                    Manicure & Pedicure, pill tabs everywhere else. */}
                {isDropdownCategory ? (
                  <div className="mb-4">
                    <label
                      className="relative flex items-center rounded-full px-4 py-2 text-xs f-body uppercase tracking-wide"
                      style={{ border: `1px solid ${BORDER}`, background: "#fff", color: INK }}
                    >
                      <select
                        value={activeSub}
                        onChange={(e) => setActiveSub(e.target.value)}
                        className="appearance-none bg-transparent w-full pr-6 focus:outline-none"
                        style={{ color: INK }}
                      >
                        {cat.subcategories.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="w-3.5 h-3.5 absolute right-4 pointer-events-none"
                        style={{ color: ROSE }}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="flex gap-2 flex-wrap mb-4">
                    {cat.subcategories.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveSub(s.id)}
                        className="px-3 py-1 rounded-full text-xs f-body uppercase tracking-wide transition-colors"
                        style={
                          activeSub === s.id
                            ? { background: ROSE, color: "#fff" }
                            : { background: "#fff", color: MUTED, border: `1px solid ${BORDER}` }
                        }
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {activeSubcategory?.items.map((it) => {
                    const key = serviceKey(cat.id, activeSubcategory.id, it.id);
                    const isChecked = !!selected[key];
                    return (
                      <label
                        key={key}
                        className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 cursor-pointer transition-colors"
                        style={{
                          border: `1px solid ${isChecked ? ROSE : BORDER}`,
                          background: isChecked ? "#FDF1F5" : "#fff",
                        }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="shrink-0 w-5 h-5 rounded-md flex items-center justify-center"
                            style={{
                              border: `1.5px solid ${isChecked ? ROSE : "#D5D2C8"}`,
                              background: isChecked ? ROSE : "transparent",
                            }}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 text-white" />}
                          </span>
                          {it.image && (
                            <img
                              src={it.image}
                              alt={it.name}
                              className="shrink-0 w-10 h-10 rounded-lg object-cover"
                              style={{ border: `1px solid ${BORDER}` }}
                              draggable={false}
                            />
                          )}
                          <span className="min-w-0">
                            <span className="f-body text-sm block truncate" style={{ color: INK }}>
                              {it.name}
                            </span>
                            <span className="f-mono text-[11px]" style={{ color: MUTED }}>
                              {formatDuration(it.duration)}
                            </span>
                          </span>
                        </div>
                        <span className="f-mono text-sm shrink-0" style={{ color: ROSE }}>
                          {it.priceLabel}
                        </span>
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={isChecked}
                          onChange={() => toggleService(cat.id, activeSubcategory.id, it)}
                        />
                      </label>
                    );
                  })}
                </div>

                {cart.length > 0 && (
                  <div
                    className="mt-4 rounded-xl px-4 py-3 flex items-center justify-between f-body text-sm"
                    style={{ background: "#F7F5F0" }}
                  >
                    <span style={{ color: MUTED }}>
                      {cart.length} service{cart.length > 1 ? "s" : ""} selected
                    </span>
                    <span className="f-mono" style={{ color: INK }}>
                      {formatDuration(cartDuration)} · {money(cartPrice)}
                      {hasVariable ? "+" : ""}
                    </span>
                  </div>
                )}
                {touched && cart.length === 0 && (
                  <p className="text-xs mt-2" style={{ color: ROSE }}>
                    Select at least one service.
                  </p>
                )}
              </section>

              {/* ---------------- Date & time ---------------- */}
              <section>
                <SectionLabel icon={CalendarDays} text="Date & time" />
                <p className="f-body text-xs mb-3" style={{ color: MUTED }}>
                  Open Tuesday–Saturday, 9:00 AM–8:00 PM.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Date">
                    <input
                      type="date"
                      min={TODAY}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        setTime("");
                      }}
                      className="w-full bg-transparent f-body text-sm focus:outline-none"
                      style={{ color: INK }}
                    />
                  </Field>
                  <Field label="Time" icon={Clock3}>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      disabled={!date || dateClosed || availableSlots.length === 0}
                      className="w-full bg-transparent f-body text-sm focus:outline-none disabled:text-[#B7B9C2]"
                      style={{ color: INK }}
                    >
                      <option value="">
                        {!date
                          ? "Pick a date first"
                          : dateClosed
                          ? "Closed that day"
                          : availableSlots.length === 0
                          ? "No times left"
                          : "Select a time"}
                      </option>
                      {availableSlots.map((s) => (
                        <option key={s.minute} value={s.label}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                {dateClosed && (
                  <p className="text-xs mt-2" style={{ color: ROSE }}>
                    We're closed Sundays &amp; Mondays — please pick another date.
                  </p>
                )}
                {touched && !dateClosed && (!date || !time) && (
                  <p className="text-xs mt-2" style={{ color: ROSE }}>
                    Choose a date and time to continue.
                  </p>
                )}
              </section>

              {/* ---------------- Your details ---------------- */}
              <section>
                <SectionLabel icon={User} text="Your details" />
                <div className="space-y-3">
                  <Field label="Full name">
                    <input
                      type="text"
                      value={customer.name}
                      onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                      className="w-full bg-transparent f-body text-sm focus:outline-none"
                      style={{ color: INK }}
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      type="email"
                      value={customer.email}
                      onChange={(e) => setCustomer((c) => ({ ...c, email: e.target.value }))}
                      className="w-full bg-transparent f-body text-sm focus:outline-none"
                      style={{ color: INK }}
                    />
                  </Field>
                  <Field label="Phone number">
                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                      placeholder="e.g. 0803 123 4567"
                      className="w-full bg-transparent f-body text-sm focus:outline-none placeholder:text-[#B7B9C2]"
                      style={{ color: INK }}
                    />
                  </Field>
                  {touched && !customer.phone.trim() && (
                    <p className="text-xs" style={{ color: ROSE }}>
                      A phone number is required so we can confirm your booking.
                    </p>
                  )}
                </div>
              </section>

              {/* ---------------- Notes ---------------- */}
              <section>
                <SectionLabel icon={MessageSquare} text="Notes (optional)" />
                <div className="rounded-xl px-4 py-3" style={{ border: `1px solid ${BORDER}` }}>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="Style references, allergies, or a custom request we don't have listed..."
                    className="w-full bg-transparent f-body text-sm focus:outline-none placeholder:text-[#B7B9C2] resize-none"
                    style={{ color: INK }}
                  />
                </div>
              </section>

              {/* ---------------- Submit ---------------- */}
              <div className="pt-2 border-t" style={{ borderColor: BORDER }}>
                <div className="flex items-center justify-between f-body text-sm mb-4 pt-5">
                  <span style={{ color: MUTED }}>Total</span>
                  <span className="f-mono text-base font-semibold" style={{ color: INK }}>
                    {money(cartPrice)}
                    {hasVariable ? "+" : ""}
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full text-white f-body text-sm font-semibold flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] active:scale-[0.99]"
                  style={{ background: `linear-gradient(90deg, ${ROSE}, #E0407F)` }}
                >
                  Request appointment <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            /* ---------------- Confirmation ---------------- */
            <div>
              <div className="flex items-center gap-2 mb-5">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "#EAF7EE" }}
                >
                  <ClipboardCheck className="w-4 h-4" style={{ color: "#2E9E5B" }} />
                </span>
                <span
                  className="px-3 py-1 rounded-full text-xs f-mono"
                  style={{ background: "#FDF1F5", color: ROSE }}
                >
                  {appointment.status}
                </span>
              </div>

              <div className="space-y-2 f-mono text-sm" style={{ color: INK }}>
                <Row label="Appointment ID" value={appointment.id} />
                <Row label="Reference" value={appointment.reference} />
                <Row
                  label="Date"
                  value={new Date(`${appointment.date}T00:00:00`).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                />
                <Row label="Time" value={appointment.time} />
                <Row label="Duration" value={formatDuration(appointment.duration)} />
                <Row
                  label="Total"
                  value={money(appointment.price) + (appointment.hasVariable ? "+" : "")}
                />
              </div>

              <div className="mt-4 pt-4 border-t" style={{ borderColor: BORDER }}>
                {appointment.services.map((s) => (
                  <div key={s.key} className="flex items-center gap-2 py-1">
                    {s.image && (
                      <img
                        src={s.image}
                        alt={s.name}
                        className="w-7 h-7 rounded-md object-cover shrink-0"
                        style={{ border: `1px solid ${BORDER}` }}
                      />
                    )}
                    <p className="f-body text-sm" style={{ color: MUTED }}>
                      • {s.name}
                    </p>
                  </div>
                ))}
              </div>

              {appointment.notes && (
                <p className="f-body text-sm mt-4 italic" style={{ color: MUTED }}>
                  "{appointment.notes}"
                </p>
              )}

              <button
                onClick={resetAll}
                className="w-full mt-7 py-3 rounded-full f-body text-sm font-medium"
                style={{ background: INK, color: "#fff" }}
              >
                Book another appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- small pieces ---------------------------- */

function SectionLabel({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="w-4 h-4" style={{ color: GOLD }} />
      <h2 className="f-body text-xs font-semibold uppercase tracking-wider" style={{ color: INK }}>
        {text}
      </h2>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block rounded-xl px-4 py-2.5" style={{ border: `1px solid ${BORDER}` }}>
      <span className="block text-[10px] uppercase tracking-wider f-body mb-0.5" style={{ color: MUTED }}>
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span style={{ color: MUTED }}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

/* ============================================================================
   EXPORTS FOR THE FUTURE ADMIN PANEL
   Import these into an Admin component to build/edit/delete/change prices
   and images without ever touching this file again:
     import {
       getServices, saveServices, addItem, updateItem, deleteItem,
       addSubcategory, deleteSubcategory, addCategory, deleteCategory,
       DEFAULT_SERVICES, ICONS,
     } from "./BookingPage";
============================================================================ */
export {
  getServices,
  saveServices,
  addItem,
  updateItem,
  deleteItem,
  addSubcategory,
  deleteSubcategory,
  addCategory,
  deleteCategory,
  DEFAULT_SERVICES,
  ICONS,
};