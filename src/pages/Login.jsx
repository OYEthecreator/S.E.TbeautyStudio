import React, { useState } from "react";
import { Eye, EyeOff, ArrowRight, Lock, Check } from "lucide-react";

/**
 * SET BEAUTY STUDIO — Auth Page Concept
 * -------------------------------------------------------------
 * Design tokens
 *  Color:  ink #0A1128 (page bg) · surface #0D1B3E (panels)
 *          deep #111318 (editorial panel) · gold #C4A35A (signature accent)
 *          rose #C4175A (primary action, matches site CTA)
 *  Type:   'Playfair Display' — headlines, the wordmark, the seal glyph
 *          'Inter' — labels, inputs, body (matches the rest of the site)
 *  Layout: split invitation card — dark editorial panel (left) sealed to
 *          a floating auth card (right) by a hairline gold thread with a
 *          rotating wax-seal monogram at the seam.
 *  Signature: the wax seal. It sits on the seam between the two panels
 *          and physically rotates open (180°) when you switch from
 *          Sign In to Create Account — an "unsealing an invitation" beat,
 *          which is the one bold gesture the rest of the page stays quiet
 *          around.
 *
 * To drop into your real project:
 *  - Replace the <a href="/"> wordmark with <Link to="/"> (react-router)
 *  - Wire the form onSubmit handlers to your auth logic
 *  - This file has no external image/router deps so it can be dropped
 *    straight into src/pages/Auth.jsx (rename the export if you like)
 */

const COLORS = {
  ink: "#0A1128",
  surface: "#0D1B3E",
  deep: "#111318",
  gold: "#C4A35A",
  rose: "#C4175A",
};

const fontImport = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600;700&display=swap');
`;

const eyebrow = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "2px",
  textTransform: "uppercase",
  color: "rgba(255,255,255,0.35)",
};

function Field({ label, type = "text", value, onChange, placeholder, autoComplete }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{ ...eyebrow, display: "block", marginBottom: 8 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: focused ? "rgba(196,163,90,0.06)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${focused ? "rgba(196,163,90,0.5)" : "rgba(255,255,255,0.09)"}`,
          borderRadius: 14,
          padding: "14px 16px",
          color: "#fff",
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          outline: "none",
          transition: "all .25s ease",
          boxShadow: focused ? "0 0 0 3px rgba(196,163,90,0.08)" : "none",
        }}
      />
    </div>
  );
}

function PasswordField({ label, value, onChange, placeholder, autoComplete }) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label style={{ ...eyebrow, display: "block", marginBottom: 8 }}>{label}</label>
      <div style={{ position: "relative" }}>
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            background: focused ? "rgba(196,163,90,0.06)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${focused ? "rgba(196,163,90,0.5)" : "rgba(255,255,255,0.09)"}`,
            borderRadius: 14,
            padding: "14px 44px 14px 16px",
            color: "#fff",
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            outline: "none",
            transition: "all .25s ease",
            boxShadow: focused ? "0 0 0 3px rgba(196,163,90,0.08)" : "none",
          }}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          style={{
            position: "absolute",
            right: 12,
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.35)",
            cursor: "pointer",
            display: "flex",
            padding: 4,
          }}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}

export default function AuthPage() {
  const [mode, setMode] = useState("signin"); // 'signin' | 'signup'
  const [agree, setAgree] = useState(false);

  const isSignup = mode === "signup";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.ink,
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <style>{fontImport}</style>
      <style>{`
        @keyframes drift { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: translateY(0) } }
        .auth-fade { animation: fadeSlide .45s cubic-bezier(.16,1,.3,1) both; }
      `}</style>

      {/* ambient glows, matching the site's existing accent-blob language */}
      <div style={{ position: "absolute", top: -120, right: -120, width: 420, height: 420, borderRadius: "50%", background: `${COLORS.rose}22`, filter: "blur(90px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -140, left: -100, width: 380, height: 380, borderRadius: "50%", background: `${COLORS.gold}14`, filter: "blur(90px)", pointerEvents: "none" }} />

      <div className="min-h-screen flex flex-col md:flex-row">
        {/* ── EDITORIAL PANEL ─────────────────────────────── */}
        <div
          className="md:flex hidden"
          style={{
            flex: "0 0 44%",
            background: COLORS.deep,
            position: "relative",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 56px 48px",
            borderRight: "1px solid rgba(196,163,90,0.15)",
          }}
        >
          {/* floating gold dust */}
          {[
            { top: "18%", left: "72%", size: 3, delay: "0s" },
            { top: "38%", left: "20%", size: 2, delay: "1.2s" },
            { top: "64%", left: "80%", size: 2.5, delay: "2.1s" },
            { top: "78%", left: "30%", size: 2, delay: "0.6s" },
          ].map((d, i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                top: d.top,
                left: d.left,
                width: d.size,
                height: d.size,
                borderRadius: "50%",
                background: COLORS.gold,
                opacity: 0.5,
                animation: `drift 6s ease-in-out ${d.delay} infinite`,
              }}
            />
          ))}

          <a href="/" style={{ textDecoration: "none", position: "relative", zIndex: 1 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#fff", fontWeight: 500 }}>
              SET<span style={{ color: COLORS.rose }}>.</span>
            </span>
          </a>

          <div style={{ position: "relative", zIndex: 1 }}>
            <span style={{ ...eyebrow, color: COLORS.gold, display: "block", marginBottom: 18 }}>
              By Appointment Only
            </span>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(2.1rem, 3vw, 2.7rem)",
                lineHeight: 1.2,
                color: "#fff",
                marginBottom: 22,
                maxWidth: 380,
              }}
            >
              Beauty is an appointment{" "}
              <span style={{ fontStyle: "italic", color: COLORS.gold }}>with yourself.</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13.5, lineHeight: 1.8, maxWidth: 340 }}>
              Your account keeps your appointment history, saved stylists, and
              preferences in one place — so every visit picks up exactly
              where the last one left off.
            </p>
          </div>

          <p style={{ ...eyebrow, position: "relative", zIndex: 1, color: "rgba(255,255,255,0.25)" }}>
            1 Oba Yekini · Ikate, Lekki
          </p>
        </div>

        {/* ── SEAM / WAX SEAL (desktop only) ──────────────── */}
        <div
          className="hidden md:block"
          style={{
            position: "absolute",
            left: "44%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              border: `1px solid ${COLORS.gold}80`,
              background: `radial-gradient(circle at 35% 30%, ${COLORS.gold}55, ${COLORS.ink} 70%)`,
              boxShadow: "0 8px 30px rgba(0,0,0,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: isSignup ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform .7s cubic-bezier(.16,1,.3,1)",
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: 24,
                color: "#fff",
                transform: isSignup ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform .7s cubic-bezier(.16,1,.3,1)",
              }}
            >
              S
            </span>
          </div>
        </div>

        {/* ── AUTH PANEL ───────────────────────────────────── */}
        <div
          className="flex-1 flex items-center justify-center"
          style={{ padding: "40px 20px" }}
        >
          <div style={{ width: "100%", maxWidth: 400 }}>
            {/* mobile-only compact wordmark + seal */}
            <div className="md:hidden" style={{ textAlign: "center", marginBottom: 28 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  margin: "0 auto 14px",
                  borderRadius: "50%",
                  border: `1px solid ${COLORS.gold}80`,
                  background: `radial-gradient(circle at 35% 30%, ${COLORS.gold}55, ${COLORS.ink} 70%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: isSignup ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform .7s cubic-bezier(.16,1,.3,1)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    fontSize: 18,
                    color: "#fff",
                    transform: isSignup ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform .7s cubic-bezier(.16,1,.3,1)",
                  }}
                >
                  S
                </span>
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, color: "#fff" }}>
                SET<span style={{ color: COLORS.rose }}>.</span> Beauty Studio
              </span>
            </div>

            {/* card */}
            <div
              style={{
                background: COLORS.surface,
                border: "1px solid rgba(255,255,255,0.08)",
                borderTop: `2px solid ${COLORS.gold}`,
                borderRadius: 24,
                padding: "36px 32px",
                boxShadow: "0 30px 80px rgba(0,0,0,0.35)",
              }}
            >
              {/* tab toggle */}
              <div
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 100,
                  padding: 4,
                  marginBottom: 28,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 4,
                    bottom: 4,
                    left: isSignup ? "50%" : 4,
                    width: "calc(50% - 4px)",
                    background: COLORS.rose,
                    borderRadius: 100,
                    transition: "left .35s cubic-bezier(.16,1,.3,1)",
                  }}
                />
                {["signin", "signup"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    style={{
                      position: "relative",
                      zIndex: 1,
                      background: "none",
                      border: "none",
                      padding: "10px 0",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.5px",
                      color: mode === m ? "#fff" : "rgba(255,255,255,0.4)",
                      cursor: "pointer",
                      transition: "color .25s",
                    }}
                  >
                    {m === "signin" ? "Sign In" : "Create Account"}
                  </button>
                ))}
              </div>

              {!isSignup ? (
                <div key="signin" className="auth-fade" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#fff", marginBottom: 4 }}>
                      Welcome back
                    </h2>
                    <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.4)" }}>
                      Sign in with your email or phone number.
                    </p>
                  </div>

                  <Field label="Email or Phone Number" placeholder="you@example.com" autoComplete="username" />
                  <PasswordField label="Password" placeholder="••••••••" autoComplete="current-password" />

                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: -8 }}>
                    <a href="#" style={{ fontSize: 12, color: COLORS.gold, textDecoration: "none" }}>
                      Forgot password?
                    </a>
                  </div>

                  <button
                    style={{
                      width: "100%",
                      background: COLORS.rose,
                      color: "#fff",
                      border: "none",
                      borderRadius: 100,
                      padding: "15px 20px",
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      transition: "all .25s",
                      boxShadow: "0 8px 24px rgba(196,23,90,0.35)",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#a8124d")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = COLORS.rose)}
                  >
                    Sign In <ArrowRight size={15} />
                  </button>

                  <p style={{ textAlign: "center", fontSize: 12.5, color: "rgba(255,255,255,0.35)" }}>
                    New to SET Beauty?{" "}
                    <button
                      onClick={() => setMode("signup")}
                      style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", padding: 0, fontSize: 12.5 }}
                    >
                      Create an account
                    </button>
                  </p>
                </div>
              ) : (
                <div key="signup" className="auth-fade" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#fff", marginBottom: 4 }}>
                      Join the studio
                    </h2>
                    <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.4)" }}>
                      Create your account to start booking.
                    </p>
                  </div>

                  <Field label="Full Name" placeholder="Amara Johnson" autoComplete="name" />
                  <Field label="Email or Phone Number" placeholder="you@example.com" autoComplete="username" />
                  <PasswordField label="Password" placeholder="••••••••" autoComplete="new-password" />
                  <PasswordField label="Confirm Password" placeholder="••••••••" autoComplete="new-password" />

                  <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", marginTop: -4 }}>
                    <span
                      onClick={() => setAgree((a) => !a)}
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 5,
                        border: `1px solid ${agree ? COLORS.gold : "rgba(255,255,255,0.25)"}`,
                        background: agree ? COLORS.gold : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 1,
                        transition: "all .2s",
                      }}
                    >
                      {agree && <Check size={12} color={COLORS.ink} strokeWidth={3} />}
                    </span>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>
                      I agree to the Terms of Service and Privacy Policy.
                    </span>
                  </label>

                  <button
                    style={{
                      width: "100%",
                      background: COLORS.rose,
                      color: "#fff",
                      border: "none",
                      borderRadius: 100,
                      padding: "15px 20px",
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      transition: "all .25s",
                      boxShadow: "0 8px 24px rgba(196,23,90,0.35)",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#a8124d")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = COLORS.rose)}
                  >
                    Create Account <ArrowRight size={15} />
                  </button>

                  <p style={{ textAlign: "center", fontSize: 12.5, color: "rgba(255,255,255,0.35)" }}>
                    Already a member?{" "}
                    <button
                      onClick={() => setMode("signin")}
                      style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", padding: 0, fontSize: 12.5 }}
                    >
                      Sign in
                    </button>
                  </p>
                </div>
              )}
            </div>

            <p
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                marginTop: 20,
                fontSize: 11,
                color: "rgba(255,255,255,0.25)",
              }}
            >
              <Lock size={11} /> Secured & encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}