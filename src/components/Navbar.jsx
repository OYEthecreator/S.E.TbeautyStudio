import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Payment Plans', path: '/payment-plans' },
    { name: 'Appointments', path: '/appointments' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },


  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/96 backdrop-blur-xl shadow-[0_1px_30px_rgba(0,0,0,0.07)] border-b border-gray-100/80'
          : 'bg-white/85 backdrop-blur-lg'
      }`}>
        {/* Top accent bar */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#0A1535] via-[#C4175A] to-[#0A1535]" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center h-[70px]">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0A1535] to-[#C4175A] flex items-center justify-center">
                <span className="text-white text-[10px] font-bold tracking-widest">S</span>
              </div>
              <span className="text-[20px] font-black tracking-[-0.04em] text-[#0A1535]">
                SET<span className="text-[#C4175A]">.</span><span className="text-[#C4175A] font-light italic">Beauty</span>
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                link.highlight ? (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative mx-1 px-3.5 py-1.5 text-[12px] font-bold tracking-wide rounded-full border transition-all duration-200
                      ${isActive(link.path)
                        ? 'bg-[#C4175A] text-white border-[#C4175A]'
                        : 'text-[#C4175A] border-[#C4175A]/40 hover:bg-[#C4175A] hover:text-white hover:border-[#C4175A]'
                      }`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-4 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 rounded-full
                      ${isActive(link.path)
                        ? 'text-[#C4175A]'
                        : 'text-[#3a3a4a] hover:text-[#0A1535]'
                      }`}
                  >
                    {link.name}
                    {isActive(link.path) && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C4175A]" />
                    )}
                  </Link>
                )
              ))}

              <Link
                to="/login"
                className="ml-3 px-5 py-2 bg-[#0A1535] text-white text-[13px] font-bold tracking-wide rounded-full hover:bg-[#C4175A] transition-colors duration-300"
              >
                Login & SignUp
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors text-[#0A1535]"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/25 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-0 right-0 h-full w-[75vw] max-w-[300px] bg-white shadow-2xl flex flex-col">
            <div className="h-[2px] w-full bg-gradient-to-r from-[#0A1535] via-[#C4175A] to-[#0A1535]" />

            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
              <span className="text-[16px] font-black tracking-[-0.03em] text-[#0A1535]">
                SET<span className="text-[#C4175A]">.</span><span className="text-[#C4175A] font-light italic">Beauty</span>
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={18} className="text-[#0A1535]" />
              </button>
            </div>

            <div className="flex flex-col flex-grow px-3 py-4 space-y-0.5 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-3 rounded-xl text-[14px] font-semibold transition-all
                    ${link.highlight
                      ? isActive(link.path)
                        ? 'bg-[#C4175A] text-white'
                        : 'text-[#C4175A] bg-[#C4175A]/6 hover:bg-[#C4175A] hover:text-white'
                      : isActive(link.path)
                        ? 'bg-[#C4175A]/8 text-[#C4175A]'
                        : 'text-[#3a3a4a] hover:bg-gray-50 hover:text-[#0A1535]'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="px-4 pb-8 pt-4 border-t border-gray-100">
              <Link
                to="/login"
                className="block w-full text-center py-3.5 bg-[#0A1535] text-white text-[14px] font-bold rounded-full hover:bg-[#C4175A] transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                Login & SignUp
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}