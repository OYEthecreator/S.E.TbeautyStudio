import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ title, description, price, duration, image }) {
  return (
    <div className="group relative bg-white rounded-3xl flex flex-col h-full border border-gray-100 hover:border-[#C4175A]/20 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(196,23,90,0.08)] hover:-translate-y-1 overflow-hidden">

      {/* ── IMAGE SECTION ───────────────────────── */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        {/* Gradient overlay for luxury feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />

        {/* Top animated accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0A1535] to-[#C4175A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>

      {/* ── CONTENT ───────────────────────── */}
      <div className="p-8 flex flex-col flex-grow">

        <div className="inline-flex items-center gap-1.5 bg-[#f0f4ff] text-[#0A1535] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-6 w-fit">
          <Clock size={10} />
          {duration}
        </div>

        <h3 className="text-xl font-bold text-[#0A1535] mb-3 leading-snug group-hover:text-[#C4175A] transition-colors duration-300">
          {title}
        </h3>

        <p className="text-[13px] text-gray-500 leading-relaxed flex-grow mb-8">
          {description}
        </p>

        {/* ── FOOTER ───────────────────────── */}
        <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
          <div>
            <p className="text-[10px] text-gray-400 font-semibold tracking-widest uppercase mb-0.5">
              Starting from
            </p>
            <span className="text-2xl font-black text-[#C4175A] tracking-tight">
              {price}
            </span>
          </div>

        </div>
      </div>

      {/* ── HOVER GLOW EFFECT ───────────────────────── */}
      <div className="absolute inset-0 rounded-3xl pointer-events-none border border-transparent group-hover:border-[#C4175A]/30 transition duration-500" />
    </div>
  );
}