import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How do I book an appointment?',
    answer: 'Booking is simple — click "Book Appointment" in the navigation or visit our booking page. Select your service, preferred date, and stylist, and you\'re all set. You\'ll receive a confirmation by email instantly.',
  },
  {
    question: 'What services do you specialise in?',
    answer: 'We specialise in classic and volume lash extensions, luxury hair braiding including knotless and box braids, signature colour work including balayage and highlights, and full manicure & pedicure services.',
  },
  {
    question: 'How long do lash extensions last?',
    answer: 'With proper care, lash extensions typically last 3–4 weeks before a fill is needed. We recommend returning every 2–3 weeks to maintain fullness. We also include a free 2-week check-in with every full set.',
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes! We offer three flexible options — pay in full (with a 5% loyalty discount), split 50/50 at booking and on the day, or spread the cost across three monthly payments. Visit our Payment Plans page for full details.',
  },
  {
    question: 'What products do you use?',
    answer: 'We use only high-end, cruelty-free professional products across every service. Our lash adhesives, hair products, and colour lines are all carefully selected for quality, longevity, and the health of your hair and skin.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We kindly ask for at least 48 hours notice for cancellations or rescheduling. Late cancellations may be subject to a partial charge. We understand life happens — please just reach out as soon as possible.',
  },
];

export default function FAQList() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'bg-white/6 border-[#C4175A]/40'
                : 'bg-white/3 border-white/8 hover:border-white/16'
            }`}
          >
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left"
            >
              <span className={`text-[15px] font-semibold leading-snug transition-colors duration-300 ${isOpen ? 'text-white' : 'text-white/70'}`}>
                {faq.question}
              </span>
              <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                isOpen ? 'bg-[#C4175A] text-white' : 'bg-white/8 text-white/40'
              }`}>
                {isOpen ? <Minus size={13} /> : <Plus size={13} />}
              </span>
            </button>

            <div
              style={{
                maxHeight: isOpen ? '300px' : '0px',
                transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                overflow: 'hidden',
              }}
            >
              <p className="px-7 pb-6 text-[13px] text-white/45 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}