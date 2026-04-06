import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';

export default function ProductCard({ name, price, image }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#C4175A]/20 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1">
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={image}
          alt={name}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${liked ? 'bg-[#C4175A] text-white shadow-[0_4px_12px_rgba(196,23,90,0.4)]' : 'bg-white/80 text-gray-400 hover:text-[#C4175A]'}`}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Link to="/cart">
            <button className="w-full bg-[#0A1535]/95 text-white text-[12px] font-bold py-3 flex items-center justify-center gap-2 hover:bg-[#C4175A] transition-colors duration-300">
              <ShoppingBag size={13} />
              Add to Cart
            </button>
          </Link>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-[14px] font-bold text-[#0A1535] mb-1 group-hover:text-[#C4175A] transition-colors duration-300">
          {name}
        </h3>
        <p className="text-[15px] font-black text-[#C4175A]">{price}</p>
      </div>
    </div>
  );
}