import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  CalendarDays,
  Scissors,
  Clock3,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  LogOut,
  Pencil,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Camera,
  ImagePlus,
  X,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const COLORS = {
  navy: "#0A1535",
  rose: "#C4175A",
  gold: "#C4A35A",
  cream: "#FAF8F5",
  text: "#242638",
  muted: "#7C7E8C",
  border: "#ECEAF0",
};

function isStrongPassword(password) {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%^&*(),.?":{}|<>_\-\\[\]/;'`~+=]/.test(password)
  );
}

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Avatar upload state
  const fileInputRef = useRef(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarHover, setAvatarHover] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarError, setAvatarError] = useState("");

  // Edit profile modal state
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({ fullName: "", email: "", phone: "" });
  const [editErrors, setEditErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  // Change password modal state
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  const authHeaders = () => {
    const token = localStorage.getItem("authToken");
    return {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    };
  };

  const syncUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("authUser", JSON.stringify(updatedUser));
    localStorage.setItem("isAuthenticated", "true");
    // Let the Navbar (and any other listener) know the profile changed
    window.dispatchEvent(new Event("authChanged"));
  };

  const loadProfile = async () => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/api/auth/me`, {
        method: "GET",
        headers: authHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("authUser");
        localStorage.removeItem("isAuthenticated");

        navigate("/login", { replace: true });
        return;
      }

      setUser(data.user);

      localStorage.setItem("authUser", JSON.stringify(data.user));
      localStorage.setItem("isAuthenticated", "true");
    } catch (err) {
      console.error("Profile error:", err);

      setError("We couldn't load your profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    localStorage.removeItem("isAuthenticated");

    window.dispatchEvent(new Event("authChanged"));

    navigate("/login", { replace: true });
  };

  // ============================================================
  // AVATAR UPLOAD — uploads immediately on selection
  // ============================================================

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset so selecting the same file again still fires onChange
    e.target.value = "";

    setAvatarError("");

    // Instant local preview while the upload is in flight
    if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    const localUrl = URL.createObjectURL(file);
    setAvatarPreview(localUrl);

    setUploadingAvatar(true);

    try {
      const formData = new FormData();
      formData.append("avatar", file);

      const token = localStorage.getItem("authToken");

      const response = await fetch(`${API_BASE}/api/auth/upload-avatar`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setAvatarError(data.message || "We couldn't upload that photo.");
        return;
      }

      syncUser(data.user);
    } catch (err) {
      console.error("Avatar upload error:", err);
      setAvatarError("Cannot reach the server. Please try again.");
    } finally {
      setUploadingAvatar(false);
    }
  };

  // ============================================================
  // EDIT PROFILE
  // ============================================================

  const openEditModal = () => {
    setEditForm({
      fullName: user.fullName || "",
      email: user.email || "",
      phone: user.phone || "",
    });
    setEditErrors({});
    setEditOpen(true);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (savingProfile) return;

    const errors = {};
    if (!editForm.fullName.trim()) {
      errors.fullName = "Full name cannot be empty.";
    }
    setEditErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSavingProfile(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/update-profile`, {
        method: "PUT",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: editForm.fullName,
          email: editForm.email,
          phone: editForm.phone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setEditErrors({ submit: data.message || "Couldn't save your changes." });
        return;
      }

      syncUser(data.user);
      setEditOpen(false);
    } catch (err) {
      console.error("Update profile error:", err);
      setEditErrors({ submit: "Cannot reach the server. Please try again." });
    } finally {
      setSavingProfile(false);
    }
  };

  // ============================================================
  // CHANGE PASSWORD
  // ============================================================

  const openPasswordModal = () => {
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setPasswordErrors({});
    setPasswordSuccess("");
    setPasswordOpen(true);
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    if (savingPassword) return;

    const errors = {};
    if (!passwordForm.currentPassword) {
      errors.currentPassword = "Enter your current password.";
    }
    if (!passwordForm.newPassword) {
      errors.newPassword = "Enter a new password.";
    } else if (!isStrongPassword(passwordForm.newPassword)) {
      errors.newPassword =
        "Must be 8+ characters with uppercase, lowercase, a number, and a special character.";
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    setPasswordErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSavingPassword(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/update-password`, {
        method: "PUT",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setPasswordErrors({ submit: data.message || "Couldn't update your password." });
        return;
      }

      setPasswordSuccess("Password updated successfully.");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });

      setTimeout(() => {
        setPasswordOpen(false);
        setPasswordSuccess("");
      }, 1200);
    } catch (err) {
      console.error("Update password error:", err);
      setPasswordErrors({ submit: "Cannot reach the server. Please try again." });
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{
          background: COLORS.cream,
          color: COLORS.navy,
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #0A1535 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="text-center relative">
          <div className="relative w-14 h-14 mx-auto mb-1">
            <div
              className="absolute inset-0 rounded-full border-2 border-t-transparent animate-spin"
              style={{
                borderColor: `${COLORS.gold} transparent ${COLORS.gold} ${COLORS.gold}`,
              }}
            />
            <div
              className="absolute inset-2 rounded-full border-2 border-b-transparent animate-spin"
              style={{
                borderColor: `transparent ${COLORS.rose} transparent ${COLORS.rose}`,
                animationDirection: "reverse",
                animationDuration: "0.9s",
              }}
            />
          </div>

          <p className="text-sm font-medium tracking-wide text-gray-400 animate-pulse">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6"
        style={{ background: COLORS.cream }}
      >
        <div className="text-center max-w-md w-full bg-white/70 backdrop-blur-xl border border-white/60 rounded-[2rem] shadow-[0_25px_80px_rgba(10,21,53,0.08)] px-8 py-10 sm:px-10 sm:py-12 animate-[fadeIn_0.5s_ease-out]">
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-6 ring-8 ring-[#C4175A]/5"
            style={{
              background: "rgba(196,23,90,0.08)",
              color: COLORS.rose,
            }}
          >
            <User size={30} />
          </div>

          <h2
            className="text-2xl sm:text-3xl font-semibold mb-3 tracking-tight"
            style={{ color: COLORS.navy, fontFamily: "'Playfair Display', serif" }}
          >
            Profile unavailable
          </h2>

          <p className="text-sm text-gray-500 mb-8 leading-relaxed">
            {error || "We couldn't find your account."}
          </p>

          <button
            onClick={() => navigate("/login")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_15px_40px_rgba(196,23,90,0.35)] active:scale-[0.98]"
            style={{ background: `linear-gradient(135deg, ${COLORS.rose}, #E0407F)` }}
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  const initials = user.fullName
    ? user.fullName
        .split(" ")
        .map((name) => name[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "S";

  const avatarSrc =
    avatarPreview || (user.avatarUrl ? `${API_BASE}${user.avatarUrl}` : null);

  return (
    <div
      className="profile-extreme min-h-screen selection:bg-[#C4175A]/20"
      style={{
        background: COLORS.cream,
        color: COLORS.text,
      }}
    >
      <style>{`
        /* =====================================================
           SET PROFILE — EXTREME EDITORIAL SYSTEM
           Visual layer only. Existing behavior untouched.
        ===================================================== */
        .profile-extreme {
          --px: #0A1535;
          --pr: #C4175A;
          --pg: #C4A35A;
          position: relative;
          overflow-x: hidden;
        }
        .profile-extreme::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 50;
          opacity: .035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.9'/%3E%3C/svg%3E");
          mix-blend-mode: multiply;
        }
        .profile-extreme > section:first-of-type {
          min-height: 570px;
          display: flex;
          align-items: center;
          isolation: isolate;
          background:
            radial-gradient(circle at 82% 38%, rgba(196,23,90,.24), transparent 24%),
            radial-gradient(circle at 8% 88%, rgba(196,163,90,.14), transparent 27%),
            linear-gradient(118deg, #070C1D 0%, #0A1535 48%, #111E49 100%) !important;
        }
        .profile-extreme > section:first-of-type::before {
          content: "SET";
          position: absolute;
          right: -3vw;
          bottom: -5rem;
          font: 900 clamp(10rem, 24vw, 25rem)/.7 Arial, sans-serif;
          letter-spacing: -.12em;
          color: rgba(255,255,255,.025);
          pointer-events: none;
        }
        .profile-extreme > section:first-of-type::after {
          content: "MEMBER / 01";
          position: absolute;
          left: 2rem;
          top: 50%;
          writing-mode: vertical-rl;
          transform: translateY(-50%) rotate(180deg);
          color: rgba(255,255,255,.23);
          font: 700 8px/1 Arial, sans-serif;
          letter-spacing: .45em;
          pointer-events: none;
        }
        .profile-extreme > section:first-of-type > div:last-child {
          max-width: 1400px;
        }
        .profile-extreme > section:first-of-type button[title="Upload a profile photo"] {
          width: 138px !important;
          height: 138px !important;
          border-radius: 32px !important;
          transform: rotate(4deg);
          transition: transform .7s cubic-bezier(.16,1,.3,1), border-radius .7s, box-shadow .7s !important;
          box-shadow: 22px 28px 80px rgba(0,0,0,.48), inset 0 0 0 1px rgba(255,255,255,.16) !important;
        }
        .profile-extreme > section:first-of-type button[title="Upload a profile photo"]:hover {
          transform: rotate(-1deg) scale(1.055) !important;
          border-radius: 18px !important;
          box-shadow: 30px 40px 100px rgba(196,23,90,.22), inset 0 0 0 1px rgba(255,255,255,.25) !important;
        }
        .profile-extreme > section:first-of-type h1 {
          font-size: clamp(3.2rem, 7vw, 6rem) !important;
          letter-spacing: -.065em !important;
          line-height: .86 !important;
          text-wrap: balance;
        }
        .profile-extreme > section:first-of-type button:not([title="Upload a profile photo"]) {
          position: relative;
          overflow: hidden;
          min-height: 62px;
          border-radius: 3px !important;
          padding-inline: 2rem !important;
          box-shadow: 18px 22px 55px rgba(196,23,90,.28) !important;
        }
        .profile-extreme > section:first-of-type button:not([title="Upload a profile photo"])::before {
          content: "";
          position: absolute;
          width: 150%;
          height: 1px;
          background: rgba(255,255,255,.5);
          left: -25%;
          top: 0;
          transform: translateX(-100%);
          transition: transform .8s;
        }
        .profile-extreme > section:first-of-type button:not([title="Upload a profile photo"]):hover::before {
          transform: translateX(100%);
        }
        .profile-extreme main {
          max-width: 1400px !important;
          padding-top: 5rem !important;
          padding-bottom: 6rem !important;
        }
        .profile-extreme main::before {
          content: "PROFILE";
          position: absolute;
          right: -1.2rem;
          top: 7rem;
          writing-mode: vertical-rl;
          font: 900 10px/1 Arial, sans-serif;
          letter-spacing: .55em;
          color: rgba(10,21,53,.12);
        }
        .profile-extreme main > section:first-of-type {
          grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 0 !important;
          border-top: 1px solid rgba(10,21,53,.13);
          border-bottom: 1px solid rgba(10,21,53,.13);
        }
        .profile-extreme main > section:first-of-type > div {
          border-right: 1px solid rgba(10,21,53,.10);
          border-radius: 0 !important;
          position: relative;
          overflow: hidden;
          padding: 1.8rem 1.5rem 2rem !important;
          transition: transform .55s cubic-bezier(.16,1,.3,1), background .55s, box-shadow .55s !important;
        }
        .profile-extreme main > section:first-of-type > div:last-child { border-right: 0; }
        .profile-extreme main > section:first-of-type > div::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          width: 0;
          background: linear-gradient(90deg, var(--pr), var(--pg));
          transition: width .6s;
        }
        .profile-extreme main > section:first-of-type > div:hover {
          transform: translateY(-7px);
          background: rgba(255,255,255,.72) !important;
          box-shadow: 0 25px 70px rgba(10,21,53,.09) !important;
        }
        .profile-extreme main > section:first-of-type > div:hover::after { width: 100%; }
        .profile-extreme main > section:first-of-type > div > div:first-child {
          border-radius: 999px !important;
          width: 42px !important;
          height: 42px !important;
          background: rgba(196,23,90,.06) !important;
        }
        .profile-extreme main > section:first-of-type > div p:first-of-type {
          font-size: 2.8rem !important;
          font-weight: 300 !important;
          letter-spacing: -.08em !important;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] {
          grid-template-columns: minmax(0,1.45fr) minmax(330px,.72fr) !important;
          gap: 4rem !important;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > section {
          border-radius: 0 !important;
          background: transparent !important;
          border: 0 !important;
          box-shadow: none !important;
          padding: 0 0 0 2rem !important;
          position: relative;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > section::before {
          content: "01";
          position: absolute;
          left: -1rem;
          top: -.8rem;
          font: 300 5rem/.8 'Playfair Display', serif;
          color: rgba(196,163,90,.16);
          z-index: -1;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > section h2 {
          font-size: clamp(2.5rem, 4vw, 4.2rem) !important;
          line-height: .9 !important;
          letter-spacing: -.055em !important;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > section > div:last-child > div {
          border-radius: 0 !important;
          background: transparent !important;
          border-bottom: 1px solid rgba(10,21,53,.11);
          padding: 1.45rem .2rem !important;
          transition: padding .45s, background .45s;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > section > div:last-child > div:hover {
          background: rgba(255,255,255,.45) !important;
          padding-left: 1rem !important;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > div > section {
          border-radius: 0 !important;
          box-shadow: 18px 25px 75px rgba(10,21,53,.07) !important;
          border: 1px solid rgba(10,21,53,.09) !important;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > div > section:last-child {
          background: linear-gradient(145deg, #0A1535, #070b18) !important;
          min-height: 260px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > div > section:last-child::after {
          content: "SET / PRIVATE MEMBERSHIP";
          position: absolute;
          right: 1.2rem;
          bottom: .9rem;
          font: 700 7px/1 Arial, sans-serif;
          letter-spacing: .35em;
          color: rgba(255,255,255,.22);
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > div > section:first-child > div:last-child {
          border-radius: 0 !important;
          background: #F4F1EC !important;
          transition: transform .45s, box-shadow .45s;
        }
        .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > div > section:first-child > div:last-child:hover {
          transform: translateX(5px);
          box-shadow: 0 15px 35px rgba(10,21,53,.07);
        }
        .profile-extreme main > div.flex.justify-center button {
          border-radius: 0 !important;
          min-width: 160px;
          letter-spacing: .28em;
          transition: all .5s !important;
        }
        @media (max-width: 1023px) {
          .profile-extreme > section:first-of-type { min-height: auto; }
          .profile-extreme > section:first-of-type::after { display:none; }
          .profile-extreme main > section:first-of-type { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .profile-extreme main > section:first-of-type > div:nth-child(2) { border-right: 0; }
          .profile-extreme main > section:first-of-type > div:nth-child(-n+2) { border-bottom: 1px solid rgba(10,21,53,.10); }
          .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
        @media (max-width: 640px) {
          .profile-extreme > section:first-of-type h1 { font-size: 3rem !important; }
          .profile-extreme > section:first-of-type button[title="Upload a profile photo"] { width: 100px !important; height: 100px !important; border-radius: 25px !important; }
          .profile-extreme main { padding-top: 3rem !important; }
          .profile-extreme main > section:first-of-type > div { padding: 1.2rem 1rem 1.5rem !important; }
          .profile-extreme main > section:first-of-type > div p:first-of-type { font-size: 2.2rem !important; }
          .profile-extreme main > div.grid.lg\\:grid-cols-\\[1.4fr_0.8fr\\] > section { padding-left: 0 !important; }
        }
      `}</style>

      {/* TOP SPACING FOR NAVBAR */}
      <div className="h-[70px]" />

      {/* BACK NAVIGATION */}
      <div className="relative z-30 max-w-6xl mx-auto px-5 sm:px-8 pt-5 pb-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="group relative w-12 h-12 flex items-center justify-center rounded-full border transition-all duration-500 hover:scale-110 hover:bg-[#0A1535] hover:text-white active:scale-95"
          style={{
            borderColor: "rgba(196,163,90,0.35)",
            color: COLORS.navy,
            background: "rgba(250,248,245,0.82)",
            backdropFilter: "blur(14px)",
            boxShadow: "0 10px 35px rgba(10,21,53,0.08)",
          }}
        >
          <ArrowLeft
            size={20}
            strokeWidth={1.5}
            className="relative z-10 transition-transform duration-500 group-hover:-translate-x-1"
          />

          <span
            className="absolute inset-0 rounded-full border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ borderColor: COLORS.gold }}
          />

          <span
            className="absolute -inset-1 rounded-full border border-[#C4A35A]/0 group-hover:border-[#C4A35A]/20 transition-all duration-500"
          />
        </button>
      </div>

      {/* HERO */}
      <section
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(160deg, ${COLORS.navy} 0%, #101c47 55%, ${COLORS.navy} 100%)`,
        }}
      >
        {/* Decorative glows */}
        <div
          className="absolute -top-32 -right-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl animate-[pulse_7s_ease-in-out_infinite]"
          style={{
            background: "rgba(196,23,90,0.22)",
          }}
        />

        <div
          className="absolute -bottom-40 -left-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl animate-[pulse_9s_ease-in-out_infinite]"
          style={{
            background: "rgba(196,163,90,0.14)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 sm:gap-10">

            <div className="flex items-center gap-5 sm:gap-6">
              {/* AVATAR / PHOTO UPLOAD */}
              <div
                className="relative flex-shrink-0"
                onMouseEnter={() => setAvatarHover(true)}
                onMouseLeave={() => setAvatarHover(false)}
              >
                <div
                  className="absolute -inset-1.5 rounded-full opacity-70 blur-md transition-opacity duration-500"
                  style={{
                    background:
                      "conic-gradient(from 90deg, #C4A35A, #C4175A, #C4A35A)",
                    opacity: avatarHover ? 1 : 0.55,
                  }}
                />

                <button
                  type="button"
                  onClick={handleAvatarClick}
                  title="Upload a profile photo"
                  aria-label="Upload a profile photo from your gallery or camera"
                  disabled={uploadingAvatar}
                  className="group relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 ring-4 ring-[#0A1535] transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C4A35A]"
                  style={{
                    background:
                      avatarSrc
                        ? "#000"
                        : "linear-gradient(135deg, #C4A35A, #C4175A)",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
                  }}
                >
                  {avatarSrc ? (
                    <img
                      src={avatarSrc}
                      alt="Your profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl md:text-3xl font-semibold text-white">
                      {initials}
                    </span>
                  )}

                  {/* Hover / focus overlay prompting upload */}
                  <span
                    className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[#0A1535]/0 group-hover:bg-[#0A1535]/60 transition-all duration-300 opacity-0 group-hover:opacity-100"
                  >
                    {uploadingAvatar ? (
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <ImagePlus size={18} className="text-white" />
                        <span className="text-[9px] font-bold uppercase tracking-wider text-white">
                          {avatarSrc ? "Change" : "Add photo"}
                        </span>
                      </>
                    )}
                  </span>
                </button>

                {/* Camera badge */}
                <span
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center shadow-lg pointer-events-none ring-4"
                  style={{
                    background: COLORS.rose,
                    ["--tw-ring-color"]: COLORS.navy,
                  }}
                >
                  <Camera size={13} className="text-white" />
                </span>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleAvatarChange}
                  className="hidden"
                />

                {avatarError && (
                  <p className="absolute top-full left-0 mt-2 w-48 text-[11px] leading-snug text-[#ff97a8]">
                    {avatarError}
                  </p>
                )}
              </div>

              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.25em] mb-2 font-bold"
                  style={{
                    color: COLORS.gold,
                  }}
                >
                  SET Beauty Member
                </p>

                <h1
                  className="text-3xl sm:text-4xl md:text-[2.75rem] font-medium text-white leading-tight tracking-tight"
                  style={{
                    fontFamily:
                      "'Playfair Display', serif",
                  }}
                >
                  {user.fullName}
                </h1>

                <div className="flex items-center gap-2 mt-3">
                  <CheckCircle2
                    size={14}
                    style={{ color: "#8BD5A3" }}
                  />

                  <span className="text-xs text-white/50 tracking-wide">
                    Verified account
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate("/Booking")}
              className="group flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm font-bold tracking-wide transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] w-full md:w-auto"
              style={{
                background: `linear-gradient(135deg, ${COLORS.rose}, #E0407F)`,
                color: "#fff",
                boxShadow:
                  "0 10px 30px rgba(196,23,90,0.35)",
              }}
            >
              Book an Appointment
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </button>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">

        {/* STATS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">

          <StatCard
            icon={<CalendarDays size={19} />}
            label="Total Appointments"
            value="0"
          />

          <StatCard
            icon={<Clock3 size={19} />}
            label="Upcoming"
            value="0"
          />

          <StatCard
            icon={<CheckCircle2 size={19} />}
            label="Completed"
            value="0"
          />

          <StatCard
            icon={<Scissors size={19} />}
            label="Services"
            value="0"
          />

        </section>

        <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-5 sm:gap-6">

          {/* PERSONAL INFORMATION */}
          <section
            className="rounded-3xl p-6 sm:p-8 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(10,21,53,0.09)]"
            style={{
              background: "#fff",
              border: `1px solid ${COLORS.border}`,
              boxShadow:
                "0 15px 50px rgba(10,21,53,0.05)",
            }}
          >
            <div className="flex items-center justify-between mb-7 sm:mb-8">
              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2"
                  style={{ color: COLORS.gold }}
                >
                  Your Details
                </p>

                <h2
                  className="text-xl sm:text-2xl font-medium tracking-tight"
                  style={{
                    color: COLORS.navy,
                    fontFamily:
                      "'Playfair Display', serif",
                  }}
                >
                  Personal Information
                </h2>
              </div>

              <button
                onClick={openEditModal}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#0A1535] hover:text-white hover:rotate-12 flex-shrink-0"
                style={{
                  border: `1px solid ${COLORS.border}`,
                  color: COLORS.navy,
                }}
                title="Edit profile"
              >
                <Pencil size={16} />
              </button>
            </div>

            <div className="space-y-4 sm:space-y-5">

              <ProfileRow
                icon={<User size={18} />}
                label="Full Name"
                value={user.fullName}
              />

              <ProfileRow
                icon={<Mail size={18} />}
                label="Email Address"
                value={
                  user.email
                    ? user.email
                    : "Not added yet"
                }
                empty={!user.email}
              />

              <ProfileRow
                icon={<Phone size={18} />}
                label="Phone Number"
                value={
                  user.phone
                    ? user.phone
                    : "Not added yet"
                }
                empty={!user.phone}
              />

            </div>
          </section>

          {/* RIGHT SIDE */}
          <div className="space-y-5 sm:space-y-6">

            {/* SECURITY */}
            <section
              className="rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(10,21,53,0.07)]"
              style={{
                background: "#fff",
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      "rgba(196,163,90,0.1)",
                    color: COLORS.gold,
                  }}
                >
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <h3
                    className="font-semibold tracking-tight"
                    style={{ color: COLORS.navy }}
                  >
                    Account Security
                  </h3>

                  <p className="text-xs text-gray-400 mt-0.5">
                    Your account is protected
                  </p>
                </div>
              </div>

              <div
                onClick={openPasswordModal}
                className="flex items-center justify-between p-4 rounded-2xl transition-colors duration-300 hover:bg-[#f3efe9] cursor-pointer"
                style={{
                  background: "#FAF8F5",
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Lock
                    size={17}
                    style={{ color: COLORS.gold }}
                  />

                  <div className="min-w-0">
                    <p
                      className="text-sm font-semibold"
                      style={{ color: COLORS.navy }}
                    >
                      Password
                    </p>

                    <p className="text-xs text-gray-400">
                      ••••••••••••
                    </p>
                  </div>
                </div>

                <ChevronRight
                  size={17}
                  className="text-gray-400 flex-shrink-0"
                />
              </div>
            </section>

            {/* QUICK ACTIONS */}
            <section
              className="rounded-3xl p-6 relative overflow-hidden"
              style={{
                background: `linear-gradient(160deg, ${COLORS.navy}, #101c47)`,
                color: "#fff",
              }}
            >
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none"
                style={{ background: "rgba(196,163,90,0.15)" }}
              />

              <div className="relative flex items-center gap-2 mb-5">
                <Sparkles
                  size={17}
                  style={{ color: COLORS.gold }}
                />

                <h3 className="font-semibold tracking-tight">
                  Quick Actions
                </h3>
              </div>

              <div className="relative space-y-2">

                <ActionButton
                  icon={<CalendarDays size={17} />}
                  text="My Appointments"
                  onClick={() =>
                    navigate("/appointments")
                  }
                />

                <ActionButton
                  icon={<Scissors size={17} />}
                  text="Explore Services"
                  onClick={() =>
                    navigate("/services")
                  }
                />

              </div>
            </section>

          </div>
        </div>

        {/* LOGOUT */}
        <div className="flex justify-center mt-10 sm:mt-12">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-[#C4175A] hover:text-white hover:shadow-[0_10px_30px_rgba(196,23,90,0.3)] active:scale-[0.97]"
            style={{
              color: COLORS.rose,
              border: "1px solid rgba(196,23,90,0.18)",
            }}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

      </main>

      {/* EDIT PROFILE MODAL */}
      {editOpen && (
        <ModalShell onClose={() => setEditOpen(false)}>
          <h3
            className="text-xl font-medium mb-1"
            style={{ color: COLORS.navy, fontFamily: "'Playfair Display', serif" }}
          >
            Edit Profile
          </h3>
          <p className="text-xs text-gray-400 mb-6">
            Changes save straight to your account.
          </p>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <ModalField
              label="Full Name"
              value={editForm.fullName}
              onChange={(v) => setEditForm((p) => ({ ...p, fullName: v }))}
              error={editErrors.fullName}
            />

            <ModalField
              label="Email Address"
              value={editForm.email}
              onChange={(v) => setEditForm((p) => ({ ...p, email: v }))}
              placeholder="you@example.com"
            />

            <ModalField
              label="Phone Number"
              value={editForm.phone}
              onChange={(v) => setEditForm((p) => ({ ...p, phone: v }))}
              placeholder="080..."
            />

            {editErrors.submit && (
              <ModalError message={editErrors.submit} />
            )}

            <ModalSubmit saving={savingProfile} label="Save Changes" />
          </form>
        </ModalShell>
      )}

      {/* CHANGE PASSWORD MODAL */}
      {passwordOpen && (
        <ModalShell onClose={() => setPasswordOpen(false)}>
          <h3
            className="text-xl font-medium mb-1"
            style={{ color: COLORS.navy, fontFamily: "'Playfair Display', serif" }}
          >
            Change Password
          </h3>
          <p className="text-xs text-gray-400 mb-6">
            You'll stay signed in on this device.
          </p>

          <form onSubmit={handleSavePassword} className="space-y-4">
            <ModalPasswordField
              label="Current Password"
              value={passwordForm.currentPassword}
              onChange={(v) =>
                setPasswordForm((p) => ({ ...p, currentPassword: v }))
              }
              error={passwordErrors.currentPassword}
            />

            <ModalPasswordField
              label="New Password"
              value={passwordForm.newPassword}
              onChange={(v) =>
                setPasswordForm((p) => ({ ...p, newPassword: v }))
              }
              error={passwordErrors.newPassword}
            />

            <ModalPasswordField
              label="Confirm New Password"
              value={passwordForm.confirmPassword}
              onChange={(v) =>
                setPasswordForm((p) => ({ ...p, confirmPassword: v }))
              }
              error={passwordErrors.confirmPassword}
            />

            {passwordErrors.submit && (
              <ModalError message={passwordErrors.submit} />
            )}

            {passwordSuccess && (
              <div className="flex items-center gap-2 text-xs text-[#3ea36a] bg-[#e9f7ee] rounded-xl px-3 py-2.5">
                <CheckCircle2 size={14} />
                {passwordSuccess}
              </div>
            )}

            <ModalSubmit saving={savingPassword} label="Update Password" />
          </form>
        </ModalShell>
      )}
    </div>
  );
}

/* ============================================================
   STAT CARD
============================================================ */

function StatCard({ icon, label, value }) {
  return (
    <div
      className="rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(10,21,53,0.08)]"
      style={{
        background: "#fff",
        border: `1px solid ${COLORS.border}`,
      }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 sm:mb-4"
        style={{
          background: "rgba(196,23,90,0.07)",
          color: COLORS.rose,
        }}
      >
        {icon}
      </div>

      <p
        className="text-xl sm:text-2xl font-bold tracking-tight"
        style={{ color: COLORS.navy }}
      >
        {value}
      </p>

      <p className="text-[10px] sm:text-[11px] text-gray-400 mt-1 uppercase tracking-wide">
        {label}
      </p>
    </div>
  );
}

/* ============================================================
   PROFILE ROW
============================================================ */

function ProfileRow({ icon, label, value, empty }) {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-2xl transition-colors duration-300 hover:bg-[#f3efe9]"
      style={{
        background: "#FAF8F5",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: "#fff",
          color: COLORS.gold,
        }}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">
          {label}
        </p>

        <p
          className={`text-sm font-medium truncate ${
            empty ? "text-gray-400 italic" : ""
          }`}
          style={{
            color: empty ? undefined : COLORS.navy,
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   ACTION BUTTON
============================================================ */

function ActionButton({ icon, text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 hover:bg-white/10 hover:pl-4 active:scale-[0.98]"
    >
      <span className="flex items-center gap-3 text-sm">
        {icon}
        {text}
      </span>

      <ChevronRight
        size={16}
        className="text-white/40"
      />
    </button>
  );
}

/* ============================================================
   MODAL PRIMITIVES (new — for Edit Profile / Change Password)
============================================================ */

function ModalShell({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ background: "rgba(10,21,53,0.55)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white rounded-3xl p-6 sm:p-7 relative shadow-[0_30px_90px_rgba(10,21,53,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-[#0A1535] transition-colors"
        >
          <X size={16} />
        </button>

        {children}
      </div>
    </div>
  );
}

function ModalField({ label, value, onChange, placeholder, error }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1.5">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl px-3.5 py-2.5 text-sm outline-none transition-colors"
        style={{
          border: `1px solid ${error ? "#ff97a8" : COLORS.border}`,
          color: COLORS.navy,
        }}
      />
      {error && <ModalError message={error} small />}
    </div>
  );
}

function ModalPasswordField({ label, value, onChange, error }) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="••••••••"
          className="w-full rounded-xl px-3.5 py-2.5 pr-10 text-sm outline-none transition-colors"
          style={{
            border: `1px solid ${error ? "#ff97a8" : COLORS.border}`,
            color: COLORS.navy,
          }}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        >
          {visible ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      {error && <ModalError message={error} small />}
    </div>
  );
}

function ModalError({ message, small }) {
  return (
    <div
      className={`flex items-start gap-1.5 text-[#c4175a] ${
        small ? "mt-1.5 text-[11px]" : "text-xs bg-[#fdeef2] rounded-xl px-3 py-2.5"
      }`}
    >
      <AlertCircle size={small ? 12 : 14} className="mt-0.5 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}

function ModalSubmit({ saving, label }) {
  return (
    <button
      type="submit"
      disabled={saving}
      className="w-full py-3 rounded-full text-white text-sm font-bold tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
      style={{
        background: `linear-gradient(135deg, ${COLORS.rose}, #E0407F)`,
        boxShadow: "0 10px 30px rgba(196,23,90,0.3)",
      }}
    >
      {saving ? "Saving..." : label}
    </button>
  );
}