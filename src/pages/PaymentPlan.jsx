import React, { useEffect } from 'react';
import Layout from '../components/Layout';
import { Check, CreditCard, Landmark, Smartphone, Calendar, Shield, Clock, Banknote, Wallet, Copy } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// SOFT AOS (Animate on Scroll Hook)
// ─────────────────────────────────────────────────────────────────────────────
const useSoftAOS = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const handleIntersect = (entries, observer, visibleClass) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(visibleClass);
          observer.unobserve(entry.target);
        }
      });
    };

    const fadeUpObserver = new IntersectionObserver((e, o) => handleIntersect(e, o, "aos-fade-visible"), observerOptions);
    const scaleObserver = new IntersectionObserver((e, o) => handleIntersect(e, o, "aos-scale-visible"), observerOptions);

    document.querySelectorAll(".aos-fade").forEach(el => fadeUpObserver.observe(el));
    document.querySelectorAll(".aos-scale").forEach(el => scaleObserver.observe(el));

    return () => {
      fadeUpObserver.disconnect();
      scaleObserver.disconnect();
    };
  }, []);
};

function HeroSection() {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-[#0A1128]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1128] via-[#0D1B3E] to-[#1a0a2e]" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#C4175A]/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float-delay" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="md:ml-[10%] animate-soft-bounce">
          <h1 className="text-6xl md:text-8xl font-light tracking-tight font-serif text-white">
            <span className="block">Payment</span>
            <span className="block text-[#C4175A] ml-12 md:ml-20 mt-2">Plans</span>
          </h1>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none" style={{
        background: "linear-gradient(110deg, transparent 49%, #0A1128 49.5%, #0A1128 100%)"
      }} />
    </section>
  );
}

export default function PaymentPlans() {
  useSoftAOS();

  const handleSelectPlan = (planName) => {
    alert(`You have selected the ${planName}. Please proceed with the transfer to the account details below.`);
  };

  const plans = [
    { name: 'Pay in Full', price: '100%', note: 'at booking', discount: '5% off', perks: ['5% loyalty discount', 'Priority scheduling', 'Free aftercare kit'], featured: false, icon: <Banknote size={24} /> },
    { name: 'Split in Two', price: '50/50', note: 'deposit + balance', discount: null, perks: ['50% deposit to book', 'Balance due on service day', 'Flexible rescheduling', 'No interest fees'], featured: true, icon: <Wallet size={24} /> },
    { name: 'Monthly Plan', price: '3×', note: 'monthly payments', discount: null, perks: ['Low monthly payments', 'Spread across 3 months', 'No hidden fees', 'Cancel anytime'], featured: false, icon: <Calendar size={24} /> },
  ];

  const paymentMethods = [
    { name: 'POS', icon: <CreditCard size={20} />, desc: 'Pay at the studio' },
    { name: 'Bank Transfer', icon: <Landmark size={20} />, desc: 'Direct wire transfer' },
    { name: 'Mobile Transfer', icon: <Smartphone size={20} />, desc: 'Quick banking apps' },
  ];

  return (
    <Layout>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Playfair+Display:wght@400;600&display=swap');
        body { background: #0A1128; color: white; }
        .font-serif { font-family: 'Playfair Display', serif; }
        @keyframes softBounce { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        .animate-soft-bounce { animation: softBounce 4s ease-in-out infinite; }
        @keyframes floatSlow { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(15px, -15px); } }
        .animate-float-slow { animation: floatSlow 10s ease-in-out infinite; }
        .animate-float-delay { animation: floatSlow 12s ease-in-out infinite reverse; }

        .aos-fade { opacity: 0; transform: translateY(20px); transition: all 0.7s ease-out; }
        .aos-fade-visible { opacity: 1; transform: translateY(0); }
        .aos-scale { opacity: 0; transform: scale(0.98); transition: all 0.7s ease-out; }
        .aos-scale-visible { opacity: 1; transform: scale(1); }
        
        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        
        .glass-panel { background: rgba(13, 27, 62, 0.6); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.08); }
      `}</style>

      <main className="bg-[#0A1128] min-h-screen pb-20">
        <HeroSection />

        <div className="max-w-6xl mx-auto px-6">
          
          {/* 1. BOLD ACCOUNT DETAILS SECTION */}
          <div className="mb-16 aos-scale bg-gradient-to-r from-[#C4175A]/20 to-blue-900/20 border border-[#C4175A]/30 rounded-[2rem] p-8 text-center relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-[#C4175A] text-xs font-bold tracking-[0.2em] uppercase mb-4">Official Payment Details</p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white mb-2">0123456789</h2>
              <p className="text-xl font-medium text-white/80 uppercase tracking-widest mb-1">GT BANK PLC</p>
              <p className="text-sm text-white/40">Account Name: Studio Luxury Services Limited</p>
              <div className="mt-6 flex justify-center gap-4">
                <div className="flex items-center gap-2 text-[10px] text-white/60 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                  <Shield size={12} className="text-[#C4175A]" /> Verfied Business Account
                </div>
              </div>
            </div>
          </div>

          {/* 2. PLANS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan, index) => (
              <div key={plan.name} className={`aos-fade delay-${index * 100} relative rounded-[2rem] p-8 border flex flex-col ${
                plan.featured ? 'bg-gradient-to-br from-[#C4175A] to-[#8a1040] border-transparent scale-105 shadow-2xl' : 'glass-panel'
              }`}>
                <div className={`flex items-center gap-3 mb-6 ${plan.featured ? 'text-white' : 'text-[#C4175A]'}`}>
                  {plan.icon} <span className="text-[10px] font-bold tracking-widest uppercase">{plan.name}</span>
                </div>
                <div className="text-5xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.perks.map(perk => (
                    <li key={perk} className="flex items-start gap-3 text-sm">
                      <Check size={16} className={plan.featured ? 'text-white' : 'text-[#C4175A]'} />
                      <span className="opacity-70">{perk}</span>
                    </li>
                  ))}
                </ul>
                {/* Updated Button: No Redirect */}
                <button 
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`w-full py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                    plan.featured ? 'bg-white text-[#C4175A] hover:bg-white/90' : 'bg-white/5 border border-white/20 hover:border-[#C4175A]'
                  }`}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>

          {/* 3. PAYMENT METHODS (CASH REMOVED) */}
          <div className="glass-panel rounded-[2rem] p-10 aos-fade">
            <h3 className="text-center font-serif text-xl mb-10">Accepted Channels</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {paymentMethods.map((method, idx) => (
                <div key={idx} className="flex flex-col items-center text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#C4175A]/10 flex items-center justify-center text-[#C4175A]">
                    {method.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{method.name}</p>
                    <p className="text-[10px] text-white/40 uppercase">{method.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </Layout>
  );
}