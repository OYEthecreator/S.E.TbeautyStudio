import React, { useMemo, useState } from "react";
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

const item = (name, price, duration, opts = {}) => ({
  name,
  price,
  duration,
  priceLabel: opts.priceLabel || money(price),
  isVariable: !!opts.isVariable,
});

const SERVICES = {
  hair: {
    label: "Hair",
    icon: Scissors,
    sub: {
      Styling: [
        item("Installation", 38000, 180),
        item("360 Installation", 73000, 240),
        item("Ponytail (Basic)", 28000, 90),
        item("Frontal Ponytail", 48000, 120),
        item("Basic Sew-in", 28000, 90),
        item("Wig Styling (Curling)", 18000, 60),
      ],
      Coloring: [
        item("Hair Bleaching", 10000, 60),
        item("Hair Dye", 25000, 90),
        item("Black Colour", 15000, 60),
      ],
      Relaxing: [
        item("Without Relaxer", 4500, 45),
        item("With Our Relaxer", 7000, 60),
        item("Texturizing With Our Product", 12000, 75, {
          priceLabel: "From ₦12,000",
          isVariable: true,
        }),
      ],
      Braiding: [
        item("Cornrow (10 Cornrows)", 5000, 60),
        item("Wash & Cornrows (10 Cornrows)", 10000, 90),
        item("Natural Wash & Blow Dry", 18000, 90),
      ],
    },
  },
  nails: {
    label: "Nail Lounge",
    icon: Sparkles,
    sub: {
      Manicure: [
        item("Acrylic Short (with design)", 23000, 90),
        item("Gel Sticker (with design)", 18000, 75),
        item("Plain Acrylic Short", 18000, 60),
        item("Gel Polish (Natural Fingers)", 8000, 30),
      ],
      Pedicure: [
        item("Pedicure — Basic", 15000, 45),
        item("Pedicure — Classic", 20000, 60),
        item("Pedicure — Gel", 22000, 75),
      ],
    },
  },
  lashes: {
    label: "Lashes",
    icon: Eye,
    sub: {
      Extensions: [
        item("Normal Classic Lash", 20000, 60),
        item("Normal Hybrid Lash", 30000, 75),
        item("Wispy Hybrid Lash", 35000, 90),
        item("Cat Eye Hybrid Lash", 35000, 90),
      ],
    },
  },
  feet: {
    label: "Foot Care",
    icon: Footprints,
    sub: {
      Care: [
        item("Callus Removal", 9000, 30),
        item("Foot Massage & Soak", 12000, 40),
      ],
    },
  },
};

const CATEGORY_ORDER = ["hair", "nails", "lashes", "feet"];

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
      OPEN_MINUTE + Math.floor(rand() * ((CLOSE_MINUTE - OPEN_MINUTE) / 30)) * 30;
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
    slots.push({ minute: t, label: minuteTo12h(t), available: !closedOut && !overlap });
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
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${out}`;
}

function serviceKey(categoryKey, subKey, name) {
  return `${categoryKey}|${subKey}|${name}`;
}

/* ============================================================================
   COMPONENT
============================================================================ */

export default function BookingPage() {
  const [activeCategory, setActiveCategory] = useState("hair");
  const [activeSub, setActiveSub] = useState("Styling");
  const [selected, setSelected] = useState({}); // key -> service data

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [customer, setCustomer] = useState(CUSTOMER_ACCOUNT);
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [appointment, setAppointment] = useState(null);
  const [touched, setTouched] = useState(false);

  const cart = useMemo(() => Object.values(selected), [selected]);
  const cartDuration = useMemo(
    () => cart.reduce((sum, c) => sum + (c.duration ?? 30), 0),
    [cart]
  );
  const cartPrice = useMemo(() => cart.reduce((sum, c) => sum + (c.price ?? 0), 0), [cart]);
  const hasVariable = cart.some((c) => c.isVariable || c.duration == null);

  const dateClosed = isClosedDay(date);
  const timeSlots = useMemo(
    () => (date && !dateClosed ? buildTimeSlots(date, cartDuration || 30) : []),
    [date, dateClosed, cartDuration]
  );
  const availableSlots = timeSlots.filter((s) => s.available);

  const cat = SERVICES[activeCategory];

  function toggleService(categoryKey, subKey, it) {
    const key = serviceKey(categoryKey, subKey, it.name);
    setSelected((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = {
          key,
          category: SERVICES[categoryKey].label,
          sub: subKey,
          name: it.name,
          price: it.price,
          priceLabel: it.priceLabel,
          duration: it.duration,
          isVariable: it.isVariable,
        };
      }
      return next;
    });
  }

  const isValid =
    cart.length > 0 && !!date && !dateClosed && !!time && customer.phone.trim().length > 0;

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
                  {CATEGORY_ORDER.map((key) => {
                    const c = SERVICES[key];
                    const CIcon = c.icon;
                    const isActive = activeCategory === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setActiveCategory(key);
                          setActiveSub(Object.keys(c.sub)[0]);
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

                <div className="flex gap-2 flex-wrap mb-4">
                  {Object.keys(cat.sub).map((subKey) => (
                    <button
                      key={subKey}
                      type="button"
                      onClick={() => setActiveSub(subKey)}
                      className="px-3 py-1 rounded-full text-xs f-body uppercase tracking-wide transition-colors"
                      style={
                        activeSub === subKey
                          ? { background: ROSE, color: "#fff" }
                          : { background: "#fff", color: MUTED, border: `1px solid ${BORDER}` }
                      }
                    >
                      {subKey}
                    </button>
                  ))}
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {cat.sub[activeSub].map((it) => {
                    const key = serviceKey(activeCategory, activeSub, it.name);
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
                          onChange={() => toggleService(activeCategory, activeSub, it)}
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
                  <p key={s.key} className="f-body text-sm py-0.5" style={{ color: MUTED }}>
                    • {s.name}
                  </p>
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