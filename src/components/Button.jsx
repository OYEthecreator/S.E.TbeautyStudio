import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = "inline-flex items-center justify-center font-semibold transition-all duration-300 tracking-wide cursor-pointer";

  const variants = {
    primary: "px-7 py-3.5 text-sm bg-[#0A1535] text-white rounded-full hover:bg-[#162040] shadow-[0_2px_20px_rgba(10,21,53,0.25)] hover:shadow-[0_4px_30px_rgba(10,21,53,0.4)] hover:-translate-y-0.5 active:translate-y-0",
    secondary: "px-7 py-3.5 text-sm bg-[#C4175A] text-white rounded-full hover:bg-[#A81349] shadow-[0_2px_20px_rgba(196,23,90,0.25)] hover:shadow-[0_4px_30px_rgba(196,23,90,0.4)] hover:-translate-y-0.5 active:translate-y-0",
    outline: "px-7 py-3.5 text-sm bg-transparent text-[#0A1535] rounded-full border-2 border-[#0A1535] hover:bg-[#0A1535] hover:text-white hover:-translate-y-0.5 active:translate-y-0",
    ghost: "px-5 py-2.5 text-sm bg-transparent text-[#C4175A] rounded-full border border-[#C4175A]/40 hover:bg-[#C4175A]/10 hover:border-[#C4175A] hover:-translate-y-0.5",
  };

  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}