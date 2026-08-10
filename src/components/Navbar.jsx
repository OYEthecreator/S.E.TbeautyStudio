import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  UserCircle,
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Authentication state
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  // ============================================================
  // SCROLL EFFECT
  // ============================================================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setProfileOpen(false);
  }, [location]);

  // ============================================================
  // CHECK AUTHENTICATION
  // ============================================================

  useEffect(() => {
    let cancelled = false;

    const checkAuthentication = async () => {
      const token = localStorage.getItem("authToken");

      // No token = definitely not signed in
      if (!token) {
        if (!cancelled) {
          setUser(null);
          setCheckingAuth(false);
        }
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/api/auth/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        // Token is invalid, expired, or user no longer exists
        if (!response.ok) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("authUser");
          localStorage.removeItem("isAuthenticated");

          if (!cancelled) {
            setUser(null);
          }
          return;
        }

        const data = await response.json();

        if (!cancelled && data.user) {
          setUser(data.user);

          // Keep the local user information synchronized
          localStorage.setItem("authUser", JSON.stringify(data.user));
          localStorage.setItem("isAuthenticated", "true");
        }
      } catch (error) {
        console.error("Authentication check failed:", error);

        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setCheckingAuth(false);
        }
      }
    };

    checkAuthentication();

    return () => {
      cancelled = true;
    };
  }, [location.pathname]);

  // ============================================================
  // CLOSE PROFILE DROPDOWN WHEN CLICKING OUTSIDE
  // ============================================================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ============================================================
  // LOGOUT
  // ============================================================

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    localStorage.removeItem("isAuthenticated");

    setUser(null);
    setProfileOpen(false);
    setIsOpen(false);

    navigate("/", { replace: true });
  };

  // ============================================================
  // NAVIGATION
  // ============================================================

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "Payment Plans", path: "/payment-plans" },
    { name: "Appointments", path: "/appointments" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  // ============================================================
  // PROFILE INITIAL
  // ============================================================

  const profileInitial =
    user?.fullName?.trim()?.charAt(0)?.toUpperCase() || "S";

  return (
    <>
      <nav
        className={`fixed w-full top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/96 backdrop-blur-xl shadow-[0_1px_30px_rgba(0,0,0,0.07)] border-b border-gray-100/80"
            : "bg-white/85 backdrop-blur-lg"
        }`}
      >
        {/* Top accent bar */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#0A1535] via-[#C4175A] to-[#C4A35A]" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center h-[68px]">
            {/* ==================================================
                LOGO
            ================================================== */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0A1535] to-[#C4175A] flex items-center justify-center shadow-sm">
                <span className="text-white text-[10px] font-bold tracking-widest">
                  S
                </span>
              </div>

              <span className="text-[20px] font-black tracking-[-0.04em] text-[#0A1535]">
                SET
                <span className="text-[#C4175A]">.</span>
                <span className="text-[#C4175A] font-light italic">
                  Beauty
                </span>
              </span>
            </Link>

            {/* ==================================================
                DESKTOP LINKS
            ================================================== */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 rounded-full ${
                    isActive(link.path)
                      ? "text-[#C4175A]"
                      : "text-[#3a3a4a] hover:text-[#0A1535]"
                  }`}
                >
                  {link.name}

                  {isActive(link.path) && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C4175A]" />
                  )}
                </Link>
              ))}

              {/* ==================================================
                  AUTH AREA
              ================================================== */}
              {!checkingAuth && !user && (
                <Link
                  to="/login"
                  className="ml-3 px-5 py-2.5 bg-[#0A1535] text-white text-[13px] font-bold tracking-wide rounded-full hover:bg-[#C4175A] transition-all duration-300 shadow-sm hover:shadow-[0_8px_20px_rgba(196,23,90,0.2)]"
                >
                  Login & SignUp
                </Link>
              )}

              {user && (
                <div ref={profileRef} className="relative ml-4">
                  {/* PROFILE BUTTON */}
                  <button
                    type="button"
                    onClick={() => setProfileOpen((prev) => !prev)}
                    aria-label="Open profile menu"
                    aria-expanded={profileOpen}
                    className={`group flex items-center gap-2 pl-1 pr-2 py-1 rounded-full border transition-all duration-300 ${
                      profileOpen
                        ? "border-[#C4175A]/30 bg-[#C4175A]/5 shadow-[0_8px_25px_rgba(196,23,90,0.1)]"
                        : "border-gray-200 hover:border-[#C4175A]/30 hover:bg-gray-50"
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`relative w-9 h-9 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${
                        profileOpen
                          ? "bg-[#C4175A]"
                          : "bg-gradient-to-br from-[#0A1535] via-[#172653] to-[#C4175A]"
                      }`}
                    >
                      <span className="text-white text-[12px] font-bold tracking-wide">
                        {profileInitial}
                      </span>

                      {/* Online indicator */}
                      <span className="absolute bottom-[1px] right-[1px] w-[8px] h-[8px] rounded-full bg-[#55C982] border-2 border-white" />
                    </div>

                    {/* Name */}
                    <div className="hidden xl:flex flex-col items-start leading-none mr-1">
                      <span className="text-[11px] font-bold text-[#0A1535] max-w-[90px] truncate">
                        {user.fullName}
                      </span>
                      <span className="text-[9px] text-gray-400 mt-1">
                        My Account
                      </span>
                    </div>

                    <ChevronDown
                      size={13}
                      className={`text-gray-400 transition-transform duration-300 ${
                        profileOpen ? "rotate-180 text-[#C4175A]" : ""
                      }`}
                    />
                  </button>

                  {/* PROFILE DROPDOWN */}
                  {profileOpen && (
                    <div className="absolute right-0 top-[calc(100%+12px)] w-[245px] bg-white rounded-2xl border border-gray-100 shadow-[0_20px_60px_rgba(10,21,53,0.15)] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      {/* User header */}
                      <div className="px-4 py-4 bg-gradient-to-br from-[#0A1535] to-[#162653]">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                            <span className="text-white font-bold">
                              {profileInitial}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <p className="text-white text-[13px] font-bold truncate">
                              {user.fullName}
                            </p>
                            <p className="text-white/50 text-[10px] mt-0.5 truncate">
                              {user.email ||
                                user.phone ||
                                "SET Beauty Member"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Menu */}
                      <div className="p-2">
                        <Link
                          to="/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-3 rounded-xl text-[#26304A] hover:bg-[#C4175A]/6 hover:text-[#C4175A] transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#0A1535]/5 flex items-center justify-center">
                            <User size={15} />
                          </div>
                          <div>
                            <p className="text-[12px] font-bold">My Profile</p>
                            <p className="text-[9px] text-gray-400">
                              Account information
                            </p>
                          </div>
                        </Link>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                            <LogOut size={15} />
                          </div>
                          <div className="text-left">
                            <p className="text-[12px] font-bold">Logout</p>
                            <p className="text-[9px] text-gray-400">
                              Sign out of your account
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ==================================================
                MOBILE TOGGLE
            ================================================== */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors text-[#0A1535]"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ========================================================
          MOBILE DRAWER
      ======================================================== */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/25 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute top-0 right-0 h-full w-[78vw] max-w-[320px] bg-white shadow-2xl flex flex-col">
            <div className="h-[2px] w-full bg-gradient-to-r from-[#0A1535] via-[#C4175A] to-[#C4A35A]" />

            {/* Mobile header */}
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
              <span className="text-[16px] font-black tracking-[-0.03em] text-[#0A1535]">
                SET
                <span className="text-[#C4175A]">.</span>
                <span className="text-[#C4175A] font-light italic">
                  Beauty
                </span>
              </span>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={18} className="text-[#0A1535]" />
              </button>
            </div>

            {/* Mobile authenticated user */}
            {user && (
              <div className="mx-4 mt-4 p-3 rounded-2xl bg-gradient-to-br from-[#0A1535] to-[#172653]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                    <span className="text-white text-[13px] font-bold">
                      {profileInitial}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="text-white text-[12px] font-bold truncate">
                      {user.fullName}
                    </p>
                    <p className="text-white/50 text-[9px] mt-0.5 truncate">
                      {user.email || user.phone || "SET Beauty Member"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Mobile links */}
            <div className="flex flex-col flex-grow px-3 py-4 space-y-0.5 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-3 rounded-xl text-[14px] font-semibold transition-all ${
                    isActive(link.path)
                      ? "bg-[#C4175A]/8 text-[#C4175A]"
                      : "text-[#3a3a4a] hover:bg-gray-50 hover:text-[#0A1535]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile auth */}
            <div className="px-4 pb-8 pt-4 border-t border-gray-100">
              {!checkingAuth && user ? (
                <div className="space-y-2">
                  <Link
                    to="/profile"
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#0A1535] text-white text-[13px] font-bold rounded-full hover:bg-[#C4175A] transition-colors duration-300"
                  >
                    <UserCircle size={17} />
                    My Profile
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 w-full py-3 text-[13px] font-bold text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              ) : !checkingAuth ? (
                <Link
                  to="/login"
                  className="block w-full text-center py-3.5 bg-[#0A1535] text-white text-[14px] font-bold rounded-full hover:bg-[#C4175A] transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
}