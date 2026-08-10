import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Lock,
  Check,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import "./Login.css";

const COLORS = {
  ink: "#0A1128",
  surface: "#0D1B3E",
  deep: "#111318",
  gold: "#C4A35A",
  rose: "#C4175A",
};

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const eyebrow = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "2px",
  textTransform: "uppercase",
  color: "rgba(255,255,255,0.35)",
};

function Field({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
  onBlur,
}) {
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(error);

  return (
    <div>
      <label
        style={{
          ...eyebrow,
          display: "block",
          marginBottom: 8,
        }}
      >
        {label}
      </label>

      <input
        className="auth-input"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          if (onBlur) onBlur();
        }}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: focused
            ? "rgba(196,163,90,0.06)"
            : "rgba(255,255,255,0.04)",
          border: `1px solid ${
            hasError
              ? "rgba(255,90,110,0.75)"
              : focused
              ? "rgba(196,163,90,0.5)"
              : "rgba(255,255,255,0.09)"
          }`,
          borderRadius: 14,
          padding: "14px 16px",
          color: "#fff",
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          outline: "none",
          transition: "all .25s ease",
          boxShadow: hasError
            ? "0 0 0 3px rgba(255,90,110,0.06)"
            : focused
            ? "0 0 0 3px rgba(196,163,90,0.08)"
            : "none",
        }}
      />

      {hasError && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginTop: 7,
            color: "#ff7285",
            fontSize: 11.5,
            lineHeight: 1.4,
          }}
        >
          <AlertCircle size={13} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
  onBlur,
}) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const hasError = Boolean(error);

  return (
    <div>
      <label
        style={{
          ...eyebrow,
          display: "block",
          marginBottom: 8,
        }}
      >
        {label}
      </label>

      <div style={{ position: "relative" }}>
        <input
          className="auth-input"
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            if (onBlur) onBlur();
          }}
          style={{
            width: "100%",
            boxSizing: "border-box",
            background: focused
              ? "rgba(196,163,90,0.06)"
              : "rgba(255,255,255,0.04)",
            border: `1px solid ${
              hasError
                ? "rgba(255,90,110,0.75)"
                : focused
                ? "rgba(196,163,90,0.5)"
                : "rgba(255,255,255,0.09)"
            }`,
            borderRadius: 14,
            padding: "14px 44px 14px 16px",
            color: "#fff",
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            outline: "none",
            transition: "all .25s ease",
            boxShadow: hasError
              ? "0 0 0 3px rgba(255,90,110,0.06)"
              : focused
              ? "0 0 0 3px rgba(196,163,90,0.08)"
              : "none",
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
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>

      {hasError && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginTop: 7,
            color: "#ff7285",
            fontSize: 11.5,
            lineHeight: 1.4,
          }}
        >
          <AlertCircle size={13} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);
}

function validateNigerianPhone(phone) {
  const cleaned = phone.replace(/[\s()-]/g, "");
  return /^(?:\+234|234|0)(?:70|71|80|81|90|91)\d{8}$/.test(cleaned);
}

function validateContact(contact) {
  const value = contact.trim();

  if (!value) {
    return "Enter your email address or phone number.";
  }

  if (value.includes("@")) {
    if (!validateEmail(value)) {
      return "Enter a valid email address.";
    }
    return "";
  }

  if (!validateNigerianPhone(value)) {
    return "Enter a valid Nigerian phone number.";
  }

  return "";
}

function validatePassword(password) {
  if (!password) {
    return "Create a password.";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }

  if (!/[A-Z]/.test(password)) {
    return "Add at least one uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Add at least one lowercase letter.";
  }

  if (!/[0-9]/.test(password)) {
    return "Add at least one number.";
  }

  if (!/[!@#$%^&*(),.?":{}|<>_\-\\[\]/;'`~+=]/.test(password)) {
    return "Add at least one special character.";
  }

  return "";
}

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("signin");
  const [agree, setAgree] = useState(false);

  const [signinData, setSigninData] = useState({
    contact: "",
    password: "",
  });

  const [signinErrors, setSigninErrors] = useState({});
  const [isSigninSubmitting, setIsSigninSubmitting] = useState(false);

  const [signupData, setSignupData] = useState({
    fullName: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });

  const [signupErrors, setSignupErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const isSignup = mode === "signup";

  // ============================================================
  // SIGN IN
  // ============================================================

  const updateSigninField = (field, value) => {
    setSigninData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSigninErrors((prev) => ({
      ...prev,
      [field]: "",
      submit: "",
    }));
  };

  const validateSignin = () => {
    const errors = {};

    const contactError = validateContact(signinData.contact);
    if (contactError) {
      errors.contact = contactError;
    }

    if (!signinData.password) {
      errors.password = "Enter your password.";
    }

    setSigninErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignin = async (e) => {
    e.preventDefault();

    if (isSigninSubmitting) return;

    setSigninErrors((prev) => ({
      ...prev,
      submit: "",
    }));

    if (!validateSignin()) return;

    setIsSigninSubmitting(true);

    try {
      const payload = {
        contact: signinData.contact.trim(),
        password: signinData.password,
      };

      console.log("Sending login request:", {
        contact: payload.contact,
      });

      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data = {};
      const contentType = response.headers.get("content-type") || "";

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        console.error("Backend returned non-JSON response:", text);
        data = {
          message:
            response.status === 404
              ? "Login endpoint was not found. Check your backend route."
              : "The server returned an unexpected response.",
        };
      }

      console.log("Login response:", response.status, data);

      if (!response.ok) {
        setSigninErrors({
          submit:
            data.message ||
            data.error ||
            "Invalid email/phone or password.",
        });
        return;
      }

      if (!data.user) {
        console.error("Login succeeded but no user was returned:", data);
        setSigninErrors({
          submit:
            "Login succeeded, but the server did not return your account information.",
        });
        return;
      }

      localStorage.setItem("authUser", JSON.stringify(data.user));
      localStorage.setItem("isAuthenticated", "true");

      if (data.token) {
        localStorage.setItem("authToken", data.token);
      }

      console.log("Login successful:", data.user);
      

      setSigninData({
        contact: "",
        password: "",
      });

      navigate("/", { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      if (
        error instanceof TypeError &&
        error.message.includes("Failed to fetch")
      ) {
        setSigninErrors({
          submit:
            "Cannot connect to the server. Make sure your backend is running on port 5000.",
        });
      } else {
        setSigninErrors({
          submit: "Something went wrong while signing in. Please try again.",
        });
      }
    } finally {
      setIsSigninSubmitting(false);
    }
  };

  // ============================================================
  // SIGN UP
  // ============================================================

  const updateSignupField = (field, value) => {
    setSignupData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSignupErrors((prev) => ({
      ...prev,
      [field]: "",
      submit: "",
    }));

    setSuccessMessage("");
  };

  const validateSignup = () => {
    const errors = {};
    const fullName = signupData.fullName.trim();

    if (!fullName) {
      errors.fullName = "Please enter your full name.";
    } else if (fullName.length < 2) {
      errors.fullName = "Your name must be at least 2 characters.";
    } else if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/.test(fullName)) {
      errors.fullName = "Please enter a valid name.";
    }

    const contactError = validateContact(signupData.contact);
    if (contactError) {
      errors.contact = contactError;
    }

    const passwordError = validatePassword(signupData.password);
    if (passwordError) {
      errors.password = passwordError;
    }

    if (!signupData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (signupData.password !== signupData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (!agree) {
      errors.agree = "Please accept the Terms and Privacy Policy.";
    }

    setSignupErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setSuccessMessage("");
    setSignupErrors((prev) => ({
      ...prev,
      submit: "",
    }));

    if (!validateSignup()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: signupData.fullName.trim(),
        contact: signupData.contact.trim(),
        password: signupData.password,
      };

      const response = await fetch(`${API_BASE}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data = {};
      const contentType = response.headers.get("content-type") || "";

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        console.error("Registration non-JSON response:", text);
        data = {
          message:
            response.status === 404
              ? "Registration endpoint not found."
              : "Server returned an unexpected response.",
        };
      }

      if (!response.ok) {
        setSignupErrors({
          submit:
            data.message ||
            data.error ||
            "We couldn't create your account.",
        });
        return;
      }

      if (data.token) {
        localStorage.setItem("authToken", data.token);
      }

      if (data.user) {
        localStorage.setItem("authUser", JSON.stringify(data.user));
        localStorage.setItem("isAuthenticated", "true");
      }

      setSuccessMessage(
        data.message ||
          "Your account has been created successfully. Welcome to SET Beauty Studio."
      );

      setSignupData({
        fullName: "",
        contact: "",
        password: "",
        confirmPassword: "",
      });

      setAgree(false);
      setSignupErrors({});

      if (data.user) {
        setTimeout(() => {
          navigate("/", { replace: true });
        }, 1000);
      } else {
        setTimeout(() => {
          setMode("signin");
          setSuccessMessage("");
        }, 1500);
      }
    } catch (error) {
      console.error("Registration error:", error);

      if (
        error instanceof TypeError &&
        error.message.includes("Failed to fetch")
      ) {
        setSignupErrors({
          submit:
            "Cannot connect to the server. Make sure your backend is running on port 5000.",
        });
      } else {
        setSignupErrors({
          submit: "Something went wrong while creating your account.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setSigninErrors({});
    setSignupErrors({});
    setSuccessMessage("");
  };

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
      {/* Ambient glows */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: `${COLORS.rose}22`,
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: -140,
          left: -100,
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: `${COLORS.gold}14`,
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      <div className="min-h-screen flex flex-col md:flex-row">
        {/* EDITORIAL PANEL */}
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

          {/* FIXED: was missing <a */}
          <a
            href="/"
            style={{
              textDecoration: "none",
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                color: "#fff",
                fontWeight: 500,
              }}
            >
              SET
              <span style={{ color: COLORS.rose }}>.</span>
            </span>
          </a>

          <div style={{ position: "relative", zIndex: 1 }}>
            <span
              style={{
                ...eyebrow,
                color: COLORS.gold,
                display: "block",
                marginBottom: 18,
              }}
            >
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
              <span
                style={{
                  fontStyle: "italic",
                  color: COLORS.gold,
                }}
              >
                with yourself.
              </span>
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 13.5,
                lineHeight: 1.8,
                maxWidth: 340,
              }}
            >
              Your account keeps your appointment history, saved stylists, and
              preferences in one place — so every visit picks up exactly where
              the last one left off.
            </p>
          </div>

          <p
            style={{
              ...eyebrow,
              position: "relative",
              zIndex: 1,
              color: "rgba(255,255,255,0.25)",
            }}
          >
            1 Oba Yekini · Ikate, Lekki
          </p>
        </div>

        {/* SEAM / WAX SEAL */}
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

        {/* AUTH PANEL */}
        <div
          className="flex-1 flex items-center justify-center"
          style={{ padding: "40px 20px" }}
        >
          <div style={{ width: "100%", maxWidth: 400 }}>
            {/* MOBILE LOGO */}
            <div
              className="md:hidden"
              style={{ textAlign: "center", marginBottom: 28 }}
            >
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
                }}
              >
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    fontSize: 18,
                    color: "#fff",
                  }}
                >
                  S
                </span>
              </div>

              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 19,
                  color: "#fff",
                }}
              >
                SET
                <span style={{ color: COLORS.rose }}>.</span> Beauty Studio
              </span>
            </div>

            {/* CARD */}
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
              {/* TAB TOGGLE */}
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
                    type="button"
                    onClick={() => switchMode(m)}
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
                    }}
                  >
                    {m === "signin" ? "Sign In" : "Create Account"}
                  </button>
                ))}
              </div>

              {!isSignup ? (
                /* SIGN IN */
                <form
                  key="signin"
                  className="auth-fade"
                  onSubmit={handleSignin}
                  noValidate
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                  }}
                >
                  <div>
                    <h2
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 24,
                        color: "#fff",
                        marginBottom: 4,
                      }}
                    >
                      Welcome back
                    </h2>

                    <p
                      style={{
                        fontSize: 12.5,
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      Sign in with your email or phone number.
                    </p>
                  </div>

                  <Field
                    label="Email or Phone Number"
                    value={signinData.contact}
                    onChange={(e) =>
                      updateSigninField("contact", e.target.value)
                    }
                    placeholder="you@example.com"
                    autoComplete="username"
                    error={signinErrors.contact}
                    onBlur={() => {
                      const error = validateContact(signinData.contact);
                      if (error) {
                        setSigninErrors((prev) => ({
                          ...prev,
                          contact: error,
                        }));
                      }
                    }}
                  />

                  <PasswordField
                    label="Password"
                    value={signinData.password}
                    onChange={(e) =>
                      updateSigninField("password", e.target.value)
                    }
                    placeholder="••••••••"
                    autoComplete="current-password"
                    error={signinErrors.password}
                    onBlur={() => {
                      if (!signinData.password) {
                        setSigninErrors((prev) => ({
                          ...prev,
                          password: "Enter your password.",
                        }));
                      }
                    }}
                  />

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      marginTop: -8,
                    }}
                  >
                    {/* FIXED: was missing <a */}
                    <a
                      href="#"
                      style={{
                        fontSize: 12,
                        color: COLORS.gold,
                        textDecoration: "none",
                      }}
                    >
                      Forgot password?
                    </a>
                  </div>

                  {/* LOGIN ERROR */}
                  {signinErrors.submit && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                        padding: "11px 12px",
                        background: "rgba(255,90,110,0.07)",
                        border: "1px solid rgba(255,90,110,0.18)",
                        borderRadius: 10,
                        color: "#ff7285",
                        fontSize: 11.5,
                        lineHeight: 1.5,
                      }}
                    >
                      <AlertCircle size={14} />
                      <span>{signinErrors.submit}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSigninSubmitting}
                    style={{
                      width: "100%",
                      background: isSigninSubmitting
                        ? "rgba(196,23,90,0.6)"
                        : COLORS.rose,
                      color: "#fff",
                      border: "none",
                      borderRadius: 100,
                      padding: "15px 20px",
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      cursor: isSigninSubmitting ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      boxShadow: "0 8px 24px rgba(196,23,90,0.35)",
                      opacity: isSigninSubmitting ? 0.8 : 1,
                    }}
                  >
                    {isSigninSubmitting ? (
                      <>
                        <span className="auth-spinner" />
                        Signing In...
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>

                  <p
                    style={{
                      textAlign: "center",
                      fontSize: 12.5,
                      color: "rgba(255,255,255,0.35)",
                    }}
                  >
                    New to SET Beauty?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                      style={{
                        background: "none",
                        border: "none",
                        color: COLORS.gold,
                        cursor: "pointer",
                        padding: 0,
                        fontSize: 12.5,
                      }}
                    >
                      Create an account
                    </button>
                  </p>
                </form>
              ) : (
                /* SIGN UP */
                <form
                  key="signup"
                  className="auth-fade"
                  onSubmit={handleSignup}
                  noValidate
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                  }}
                >
                  <div>
                    <h2
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 24,
                        color: "#fff",
                        marginBottom: 4,
                      }}
                    >
                      Join the studio
                    </h2>

                    <p
                      style={{
                        fontSize: 12.5,
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      Create your account to start booking.
                    </p>
                  </div>

                  <Field
                    label="Full Name"
                    value={signupData.fullName}
                    onChange={(e) =>
                      updateSignupField("fullName", e.target.value)
                    }
                    placeholder="Amara Johnson"
                    autoComplete="name"
                    error={signupErrors.fullName}
                    onBlur={() => {
                      if (!signupData.fullName.trim()) {
                        setSignupErrors((prev) => ({
                          ...prev,
                          fullName: "Please enter your full name.",
                        }));
                      }
                    }}
                  />

                  <Field
                    label="Email or Phone Number"
                    value={signupData.contact}
                    onChange={(e) =>
                      updateSignupField("contact", e.target.value)
                    }
                    placeholder="you@example.com"
                    autoComplete="username"
                    error={signupErrors.contact}
                    onBlur={() => {
                      const error = validateContact(signupData.contact);
                      if (error) {
                        setSignupErrors((prev) => ({
                          ...prev,
                          contact: error,
                        }));
                      }
                    }}
                  />

                  <PasswordField
                    label="Password"
                    value={signupData.password}
                    onChange={(e) =>
                      updateSignupField("password", e.target.value)
                    }
                    placeholder="••••••••"
                    autoComplete="new-password"
                    error={signupErrors.password}
                    onBlur={() => {
                      const error = validatePassword(signupData.password);
                      if (error) {
                        setSignupErrors((prev) => ({
                          ...prev,
                          password: error,
                        }));
                      }
                    }}
                  />

                  {/* PASSWORD REQUIREMENTS */}
                  {signupData.password && (
                    <div
                      style={{
                        marginTop: -10,
                        padding: "10px 12px",
                        background: "rgba(255,255,255,0.025)",
                        borderRadius: 10,
                        border: "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      <p
                        style={{
                          margin: "0 0 7px",
                          fontSize: 10,
                          color: "rgba(255,255,255,0.35)",
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          fontWeight: 700,
                        }}
                      >
                        Password requirements
                      </p>

                      {[
                        [
                          signupData.password.length >= 8,
                          "At least 8 characters",
                        ],
                        [
                          /[A-Z]/.test(signupData.password),
                          "One uppercase letter",
                        ],
                        [
                          /[a-z]/.test(signupData.password),
                          "One lowercase letter",
                        ],
                        [/[0-9]/.test(signupData.password), "One number"],
                        [
                          /[!@#$%^&*(),.?":{}|<>_\-\\[\]/;'`~+=]/.test(
                            signupData.password
                          ),
                          "One special character",
                        ],
                      ].map(([valid, text]) => (
                        <div
                          key={text}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 7,
                            marginTop: 5,
                            fontSize: 10.5,
                            color: valid
                              ? "#8bd5a3"
                              : "rgba(255,255,255,0.3)",
                          }}
                        >
                          {valid ? (
                            <CheckCircle2 size={12} />
                          ) : (
                            <span
                              style={{
                                width: 12,
                                height: 12,
                                border: "1px solid rgba(255,255,255,0.2)",
                                borderRadius: "50%",
                              }}
                            />
                          )}
                          {text}
                        </div>
                      ))}
                    </div>
                  )}

                  <PasswordField
                    label="Confirm Password"
                    value={signupData.confirmPassword}
                    onChange={(e) =>
                      updateSignupField("confirmPassword", e.target.value)
                    }
                    placeholder="••••••••"
                    autoComplete="new-password"
                    error={signupErrors.confirmPassword}
                    onBlur={() => {
                      if (
                        signupData.confirmPassword &&
                        signupData.password !== signupData.confirmPassword
                      ) {
                        setSignupErrors((prev) => ({
                          ...prev,
                          confirmPassword: "Passwords do not match.",
                        }));
                      }
                    }}
                  />

                  {/* TERMS */}
                  <label
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      cursor: "pointer",
                      marginTop: -4,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => {
                        setAgree(e.target.checked);
                        setSignupErrors((prev) => ({
                          ...prev,
                          agree: "",
                        }));
                      }}
                      style={{
                        position: "absolute",
                        opacity: 0,
                        pointerEvents: "none",
                      }}
                    />

                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 5,
                        border: `1px solid ${
                          signupErrors.agree
                            ? "#ff7285"
                            : agree
                            ? COLORS.gold
                            : "rgba(255,255,255,0.25)"
                        }`,
                        background: agree ? COLORS.gold : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      {agree && (
                        <Check size={12} color={COLORS.ink} strokeWidth={3} />
                      )}
                    </span>

                    <span
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.45)",
                        lineHeight: 1.5,
                      }}
                    >
                      I agree to the Terms of Service and Privacy Policy.
                    </span>
                  </label>

                  {signupErrors.agree && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginTop: -12,
                        color: "#ff7285",
                        fontSize: 11.5,
                      }}
                    >
                      <AlertCircle size={13} />
                      {signupErrors.agree}
                    </div>
                  )}

                  {/* SERVER ERROR */}
                  {signupErrors.submit && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                        padding: "11px 12px",
                        background: "rgba(255,90,110,0.07)",
                        border: "1px solid rgba(255,90,110,0.18)",
                        borderRadius: 10,
                        color: "#ff7285",
                        fontSize: 11.5,
                        lineHeight: 1.5,
                      }}
                    >
                      <AlertCircle size={14} />
                      <span>{signupErrors.submit}</span>
                    </div>
                  )}

                  {/* SUCCESS */}
                  {successMessage && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                        padding: "11px 12px",
                        background: "rgba(100,210,130,0.07)",
                        border: "1px solid rgba(100,210,130,0.18)",
                        borderRadius: 10,
                        color: "#8bd5a3",
                        fontSize: 11.5,
                        lineHeight: 1.5,
                      }}
                    >
                      <CheckCircle2 size={14} />
                      <span>{successMessage}</span>
                    </div>
                  )}

                  {/* CREATE ACCOUNT */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      width: "100%",
                      background: isSubmitting
                        ? "rgba(196,23,90,0.6)"
                        : COLORS.rose,
                      color: "#fff",
                      border: "none",
                      borderRadius: 100,
                      padding: "15px 20px",
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      boxShadow: "0 8px 24px rgba(196,23,90,0.35)",
                      opacity: isSubmitting ? 0.8 : 1,
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="auth-spinner" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        Create Account
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>

                  <p
                    style={{
                      textAlign: "center",
                      fontSize: 12.5,
                      color: "rgba(255,255,255,0.35)",
                    }}
                  >
                    Already a member?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signin")}
                      style={{
                        background: "none",
                        border: "none",
                        color: COLORS.gold,
                        cursor: "pointer",
                        padding: 0,
                        fontSize: 12.5,
                      }}
                    >
                      Sign in
                    </button>
                  </p>
                </form>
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