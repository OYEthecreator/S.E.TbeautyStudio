import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  UserCircle,
  LogOut,
  User,
  ChevronDown,
  ShoppingBag,
  CalendarDays,
} from "lucide-react";
import logo from "../assets/logo.png";


const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setProfileOpen(false);
  }, [location]);

  useEffect(() => {
    let cancelled = false;

    const checkAuthentication = async () => {
      const token = localStorage.getItem("authToken");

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

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    localStorage.removeItem("isAuthenticated");

    setUser(null);
    setProfileOpen(false);
    setIsOpen(false);

    navigate("/", { replace: true });
  };

 const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Products", path: "/products" },
  { name: "Payment Plans", path: "/payment-plans" },
  { name: "Appointments", path: "/appointment" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];
  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  const profileInitial =
    user?.fullName?.trim()?.charAt(0)?.toUpperCase() || "S";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-gradient-to-r from-white via-[#EEF4FF] to-[#D9E6FA] backdrop-blur-2xl shadow-[0_8px_40px_rgba(10,21,53,0.12)]"
            : "bg-gradient-to-r from-white via-[#9caddf] to-[#021635] backdrop-blur-xl m-0 border-b-0"
        }`}
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-white via-[#C4A35A] via-[#C4175A] to-[#0A1535]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-7 lg:px-10">
          <div className="flex items-center justify-between h-[70px]">
            <Link
              to="/"
              className="relative flex items-center flex-shrink-0 group"
            >
              <div className="absolute -inset-x-5 -inset-y-3 bg-gradient-to-r from-white via-white/80 to-[#0A1535]/20 blur-xl opacity-90 pointer-events-none" />

              <div className="relative flex items-center overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-r from-white  opacity-90" />

                <img
                  src={logo}
                  alt="SET Beauty Studio"
                  className="relative h-10 w-auto sm:h-10 md:h-11 lg:h-12 object-contain select-none transition-transform duration-500 group-hover:scale-[1.03]"
                  draggable={false}
                />
              </div>
            </Link>

            <div className="hidden lg:flex items-center">
              <div className="flex items-center gap-0.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-4 py-2.5 text-[13px] font-bold tracking-wide transition-all duration-300 rounded-full ${
                      isActive(link.path)
                        ? "text-[#0A1535]"
                        : "text-[#111827] hover:text-[#0A1535]"
                    }`}
                  >
                    {link.name}

                    {isActive(link.path) && (
                      <span className="absolute bottom-[4px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C4175A] shadow-[0_0_10px_rgba(196,23,90,0.55)]" />
                    )}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Link
                  to="/cart"
                  aria-label="Cart"
                  className="group relative flex items-center justify-center w-10 h-10 rounded-full border border-[#0A1535]/10 bg-white/80 text-[#0A1535] shadow-[0_5px_18px_rgba(10,21,53,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C4175A]/30 hover:bg-[#C4175A] hover:text-white hover:shadow-[0_10px_25px_rgba(196,23,90,0.22)]"
                >
                  <ShoppingBag size={18} strokeWidth={2} />

                  <span className="pointer-events-none absolute top-[calc(100%+9px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0A1535] px-2.5 py-1.5 text-[10px] font-bold text-white opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                    Cart
                  </span>
                </Link>

                <Link
                  to="/appointment"
                  aria-label="Appointments"
                  className="group relative flex items-center justify-center w-10 h-10 rounded-full border border-[#0A1535]/10 bg-white/80 text-[#0A1535] shadow-[0_5px_18px_rgba(10,21,53,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C4175A]/30 hover:bg-[#C4175A] hover:text-white hover:shadow-[0_10px_25px_rgba(196,23,90,0.22)]"
                >
                  <CalendarDays size={18} strokeWidth={2} />

                  <span className="pointer-events-none absolute top-[calc(100%+9px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0A1535] px-2.5 py-1.5 text-[10px] font-bold text-white opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                    Appointments
                  </span>
                </Link>

                {!checkingAuth && !user && (
                  <Link
                    to="/login"
                    className="relative ml-2 overflow-hidden rounded-full px-6 py-2.5 text-[13px] font-extrabold tracking-wide text-white shadow-[0_8px_25px_rgba(10,21,53,0.18)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#C4175A] hover:shadow-[0_12px_30px_rgba(196,23,90,0.28)] group"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-[#0A1535] via-[#172653] to-[#C4A35A] bg-[length:200%_100%] animate-[gradientMove_3s_ease_infinite]" />

                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shine_2.8s_ease-in-out_infinite]" />

                    <span className="relative z-10">Sign In</span>
                  </Link>
                )}

                {user && (
                  <div ref={profileRef} className="relative ml-3">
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

                        <span className="absolute bottom-[1px] right-[1px] w-[8px] h-[8px] rounded-full bg-[#55C982] border-2 border-white" />
                      </div>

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
                          profileOpen
                            ? "rotate-180 text-[#C4175A]"
                            : ""
                        }`}
                      />
                    </button>

                    {profileOpen && (
                      <div className="absolute right-0 top-[calc(100%+12px)] w-[245px] bg-white rounded-2xl border border-gray-100 shadow-[0_20px_60px_rgba(10,21,53,0.15)] overflow-hidden">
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
                              <p className="text-[12px] font-bold">
                                My Profile
                              </p>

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
                              <p className="text-[12px] font-bold">
                                Logout
                              </p>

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
            </div>

            <div className="lg:hidden flex items-center gap-1">
              <Link
                to="/cart"
                aria-label="Cart"
                className="flex items-center justify-center p-2 text-[#0A1535] transition-all duration-300 hover:text-[#C4175A] hover:-translate-y-0.5"
              >
                <ShoppingBag size={21} strokeWidth={2} />
              </Link>

              <Link
                to="/appointment"
                aria-label="Appointments"
                className="flex items-center justify-center p-2 text-[#0A1535] transition-all duration-300 hover:text-[#C4175A] hover:-translate-y-0.5"
              >
                <CalendarDays size={21} strokeWidth={2} />
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center p-2 ml-1 text-[#0A1535] transition-all duration-300 hover:text-[#C4175A] hover:-translate-y-0.5"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? <X size={23} /> : <Menu size={23} />}
              </button>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes gradientMove {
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

          @keyframes shine {
            0% {
              transform: translateX(-120%);
            }
            45%,
            100% {
              transform: translateX(120%);
            }
          }
        `}</style>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-[#0A1535]/25 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute top-0 right-0 h-full w-[78vw] max-w-[320px] bg-white shadow-2xl flex flex-col">
            <div className="h-[2px] w-full bg-gradient-to-r from-white via-[#C4175A] to-[#0A1535]" />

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
                      {user.email ||
                        user.phone ||
                        "SET Beauty Member"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col flex-grow px-3 py-4 space-y-0.5 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-3 rounded-xl text-[14px] font-semibold transition-all ${
                    isActive(link.path)
                      ? "bg-[#C4175A]/8 text-[#C4175A]"
                      : "text-[#111827] hover:bg-gray-50 hover:text-[#0A1535]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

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
                  className="relative flex items-center justify-center w-full py-3.5 overflow-hidden rounded-full text-[14px] font-extrabold text-white shadow-[0_8px_25px_rgba(10,21,53,0.18)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#C4175A] hover:shadow-[0_12px_30px_rgba(196,23,90,0.28)] group"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[#0A1535] via-[#172653] to-[#C4A35A] bg-[length:200%_100%] animate-[gradientMove_3s_ease_infinite]" />

                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shine_2.8s_ease-in-out_infinite]" />

                  <span className="relative z-10">Sign In</span>
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
}