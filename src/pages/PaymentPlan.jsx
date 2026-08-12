import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import {
  Check,
  Copy,
  Landmark,
  Smartphone,
  ShieldCheck,
  ArrowDown,
  ArrowUpRight,
  CreditCard,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// SOFT AOS
// ─────────────────────────────────────────────────────────────────────────────

const useSoftAOS = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document
      .querySelectorAll('.aos-fade, .aos-scale, .aos-reveal')
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
};


// ─────────────────────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden bg-[#070d18] flex items-center">

      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute -left-[15%] -top-[25%] h-[42rem] w-[42rem] rounded-full bg-[#C4175A]/10 blur-[150px]" />

        <div className="absolute -right-[15%] top-[15%] h-[36rem] w-[36rem] rounded-full bg-[#263c69]/20 blur-[150px]" />

        <div className="absolute bottom-[-30%] left-[35%] h-[35rem] w-[35rem] rounded-full bg-[#8e315b]/6 blur-[150px]" />
      </div>

      {/* Editorial grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
        }}
      />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#070d18_90%)]" />

      {/* Top line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C4175A]/40 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-32 sm:px-8 lg:px-10">

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.7fr]">

          {/* Main heading */}
          <div className="aos-reveal">

            <div className="mb-9 flex items-center gap-4">
              <span className="bg-gradient-to-r from-[#C4175A] via-[#e36a91] to-[#f0c3b7] bg-clip-text text-[10px] font-bold tracking-[0.35em] text-transparent">
                PAYMENT
              </span>

              <span className="h-px w-14 bg-gradient-to-r from-[#C4175A]/70 to-transparent" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/30">
                Information
              </span>
            </div>

            <h1 className="max-w-4xl text-[clamp(4rem,9vw,8.5rem)] font-black leading-[0.8] tracking-[-0.065em] text-white">

              Simple.

              <br />

              <span className="bg-gradient-to-r from-[#C4175A] via-[#df668c] to-[#f1c4b8] bg-clip-text font-light italic text-transparent">
                Secure.
              </span>

              <br />

              <span className="text-white/90">
                Seamless.
              </span>
            </h1>

            <p className="mt-10 max-w-lg text-[13px] leading-7 text-white/40 sm:text-sm">
              Complete your payment using one of our available transfer
              methods. Everything you need is right here, clearly and
              securely.
            </p>

          </div>


          {/* Hero side detail */}
          <div
            className="aos-scale relative hidden lg:block"
            style={{ transitionDelay: '180ms' }}
          >

            <div className="relative mx-auto max-w-sm">

              {/* Large decorative number */}
              <div className="pointer-events-none absolute -right-8 -top-24 select-none text-[13rem] font-black leading-none tracking-[-0.1em] text-white/[0.018]">
                01
              </div>

              <div className="relative border-l border-white/10 pl-8">

                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#C4175A]">
                  Before you continue
                </span>

                <p className="mt-5 text-lg font-light leading-8 text-white/60">
                  Select your preferred payment method below and follow the
                  simple instructions provided.
                </p>

                <div className="mt-8 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/25">
                  <ShieldCheck size={14} className="text-[#C4175A]/70" />
                  Secure payment process
                </div>

              </div>

            </div>
          </div>

        </div>


        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-5 flex items-center gap-4 sm:left-8 lg:left-10">
          <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/20">
            Explore
          </span>

          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/25">
            <ArrowDown size={12} />
          </div>
        </div>

      </div>

      {/* Bottom editorial cut */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080d16] to-transparent" />

    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// PAYMENT DETAIL COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

function DetailRow({ label, value, copyable = false, onCopy }) {
  return (
    <div className="group border-b border-white/[0.07] py-5 last:border-b-0">

      <div className="flex items-center justify-between gap-5">

        <span className="text-[8px] font-bold uppercase tracking-[0.25em] text-white/25">
          {label}
        </span>

        <div className="flex items-center gap-3 text-right">

          <span className="text-[12px] font-medium tracking-wide text-white/75 sm:text-[13px]">
            {value}
          </span>

          {copyable && (
            <button
              type="button"
              onClick={onCopy}
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-white/30 transition-all duration-300 hover:border-[#C4175A]/40 hover:bg-[#C4175A]/10 hover:text-[#e98ba5]"
              aria-label={`Copy ${label}`}
            >
              <Copy size={12} />
            </button>
          )}

        </div>

      </div>

    </div>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// PAYMENT METHODS
// ─────────────────────────────────────────────────────────────────────────────

function PaymentMethods() {
  const [copied, setCopied] = useState(false);

  // Replace these values with the company's REAL payment information.
  const bankDetails = {
    bank: 'GT Bank PLC',
    accountName: 'Studio Luxury Services Limited',
    accountNumber: '0123456789',
  };

  const copyAccountNumber = async () => {
    try {
      await navigator.clipboard.writeText(bankDetails.accountNumber);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Unable to copy account number:', error);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#080d16] py-28 sm:py-36">

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute -right-[15%] top-[15%] h-[35rem] w-[35rem] rounded-full bg-[#C4175A]/7 blur-[140px]" />

        <div className="absolute -left-[15%] bottom-[-20%] h-[32rem] w-[32rem] rounded-full bg-[#243b63]/15 blur-[140px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section intro */}
        <div
          className="aos-fade mb-16 max-w-2xl sm:mb-20"
        >

          <div className="mb-7 flex items-center gap-4">

            <span className="bg-gradient-to-r from-[#C4175A] to-[#efb6b5] bg-clip-text text-[10px] font-bold tracking-[0.3em] text-transparent">
              01
            </span>

            <span className="h-px w-12 bg-gradient-to-r from-[#C4175A]/60 to-transparent" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/25">
              Choose your method
            </span>

          </div>

          <h2 className="text-[clamp(2.8rem,6vw,5rem)] font-black leading-[0.86] tracking-[-0.05em] text-white">

            Payment

            <br />

            <span className="bg-gradient-to-r from-[#C4175A] via-[#e16b90] to-[#f0c0b6] bg-clip-text font-light italic text-transparent">
              made simple.
            </span>

          </h2>

          <p className="mt-7 max-w-lg text-[12px] leading-7 text-white/35 sm:text-[13px]">
            We currently accept payment through bank transfer and mobile
            transfer. Choose the method that works best for you.
          </p>

        </div>


        {/* Two methods */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">


          {/* ═══════════════════════════════════════════════════════════
              BANK TRANSFER
          ═══════════════════════════════════════════════════════════ */}

          <div
            className="aos-fade group relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.06] via-white/[0.025] to-white/[0.015] shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          >

            {/* Glow */}
            <div className="pointer-events-none absolute -right-28 -top-28 h-64 w-64 rounded-full bg-[#C4175A]/10 blur-3xl opacity-50 transition-opacity duration-700 group-hover:opacity-100" />

            {/* Header */}
            <div className="relative border-b border-white/[0.07] p-7 sm:p-9">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C4175A]/20 bg-[#C4175A]/10 text-[#e9829f]">
                    <Landmark size={20} strokeWidth={1.5} />
                  </div>

                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-[0.25em] text-[#C4175A]">
                      01
                    </span>

                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      Bank Transfer
                    </h3>
                  </div>

                </div>

                <ArrowUpRight
                  size={17}
                  className="text-white/15 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#C4175A]"
                />

              </div>

              <p className="mt-6 max-w-md text-[11px] leading-6 text-white/35 sm:text-[12px]">
                Make a direct transfer to our official business account using
                the details below.
              </p>

            </div>


            {/* Account document */}
            <div className="relative p-7 sm:p-9">

              <div className="rounded-[1.5rem] border border-white/[0.07] bg-[#050a13]/50 px-5 sm:px-7">

                <DetailRow
                  label="Bank"
                  value={bankDetails.bank}
                />

                <DetailRow
                  label="Account Name"
                  value={bankDetails.accountName}
                />

                <DetailRow
                  label="Account Number"
                  value={bankDetails.accountNumber}
                  copyable
                  onCopy={copyAccountNumber}
                />

              </div>


              {/* Copy status */}
              <div className="mt-5 flex items-center justify-between gap-4">

                <div className="flex items-center gap-2">

                  <ShieldCheck
                    size={13}
                    className="text-[#C4175A]/70"
                  />

                  <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/20">
                    Official business account
                  </span>

                </div>

                <span
                  className={`text-[8px] font-bold uppercase tracking-[0.2em] transition-opacity duration-300 ${
                    copied
                      ? 'text-[#d9819c] opacity-100'
                      : 'opacity-0'
                  }`}
                >
                  Account number copied
                </span>

              </div>

            </div>

          </div>


          {/* ═══════════════════════════════════════════════════════════
              MOBILE TRANSFER
          ═══════════════════════════════════════════════════════════ */}

          <div
            className="aos-fade relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.06] via-white/[0.025] to-white/[0.015] shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl"
            style={{ transitionDelay: '150ms' }}
          >

            <div className="pointer-events-none absolute -bottom-28 -left-28 h-64 w-64 rounded-full bg-[#C4175A]/8 blur-3xl" />

            {/* Header */}
            <div className="relative border-b border-white/[0.07] p-7 sm:p-9">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C4175A]/20 bg-[#C4175A]/10 text-[#e9829f]">
                    <Smartphone size={20} strokeWidth={1.5} />
                  </div>

                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-[0.25em] text-[#C4175A]">
                      02
                    </span>

                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      Mobile Transfer
                    </h3>
                  </div>

                </div>

                <ArrowUpRight
                  size={17}
                  className="text-white/15"
                />

              </div>

              <p className="mt-6 max-w-md text-[11px] leading-6 text-white/35 sm:text-[12px]">
                Use your preferred mobile banking app to complete the transfer
                quickly and conveniently.
              </p>

            </div>


            {/* Instructions */}
            <div className="relative p-7 sm:p-9">

              <div className="space-y-0">

                {[
                  {
                    number: '01',
                    title: 'Open your banking app',
                    text: 'Select the transfer option from your preferred mobile banking app.',
                  },
                  {
                    number: '02',
                    title: 'Enter the account details',
                    text: 'Use the official account information provided alongside this page.',
                  },
                  {
                    number: '03',
                    title: 'Complete your transfer',
                    text: 'Review the details carefully before confirming your payment.',
                  },
                  {
                    number: '04',
                    title: 'Keep your receipt',
                    text: 'Save your transaction confirmation for your records.',
                  },
                ].map((step, index) => (

                  <div
                    key={step.number}
                    className="group/step flex gap-5 border-b border-white/[0.06] py-5 first:pt-0 last:border-b-0 last:pb-0"
                  >

                    <span className="bg-gradient-to-b from-[#C4175A] to-[#efb6b5] bg-clip-text pt-0.5 text-[9px] font-bold tracking-[0.2em] text-transparent">
                      {step.number}
                    </span>

                    <div>

                      <p className="text-[12px] font-semibold text-white/75">
                        {step.title}
                      </p>

                      <p className="mt-1.5 text-[10px] leading-5 text-white/25">
                        {step.text}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// PAYMENT PROCESS
// ─────────────────────────────────────────────────────────────────────────────

function PaymentProcess() {
  const steps = [
    {
      number: '01',
      title: 'Choose',
      text: 'Select the payment method that works best for you.',
    },
    {
      number: '02',
      title: 'Transfer',
      text: 'Complete your payment using the provided details.',
    },
    {
      number: '03',
      title: 'Confirm',
      text: 'Keep your transaction receipt after payment.',
    },
    {
      number: '04',
      title: 'Verified',
      text: 'Your payment can then be reviewed and confirmed.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#070c15] py-28 sm:py-36">

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C4175A]/5 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div
          className="aos-fade mb-16 text-center sm:mb-20"
        >

          <div className="mb-7 flex items-center justify-center gap-4">

            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C4175A]/60" />

            <span className="bg-gradient-to-r from-[#C4175A] to-[#efb6b5] bg-clip-text text-[9px] font-bold uppercase tracking-[0.3em] text-transparent">
              The process
            </span>

            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C4175A]/60" />

          </div>

          <h2 className="text-[clamp(2.8rem,6vw,5rem)] font-black leading-[0.88] tracking-[-0.05em] text-white">

            From payment

            <br />

            <span className="bg-gradient-to-r from-[#C4175A] via-[#e16a90] to-[#f0c0b5] bg-clip-text font-light italic text-transparent">
              to confirmation.
            </span>

          </h2>

        </div>


        {/* Process */}
        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">

          {/* Connecting line */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[24px] hidden h-px bg-gradient-to-r from-[#C4175A]/10 via-[#C4175A]/30 to-[#C4175A]/10 md:block" />

          {steps.map((step, index) => (

            <div
              key={step.number}
              data-aos="fade-up"
              className="aos-fade relative text-center"
              style={{ transitionDelay: `${index * 120}ms` }}
            >

              <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.09] bg-[#070c15]">

                <span className="bg-gradient-to-r from-[#C4175A] to-[#efb6b5] bg-clip-text text-[9px] font-bold text-transparent">
                  {step.number}
                </span>

              </div>

              <h3 className="mt-6 text-sm font-semibold text-white/75">
                {step.title}
              </h3>

              <p className="mx-auto mt-2 max-w-[190px] text-[10px] leading-5 text-white/25">
                {step.text}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// PAYMENT NOTE
// ─────────────────────────────────────────────────────────────────────────────

function PaymentNote() {
  return (
    <section className="relative overflow-hidden bg-[#080d16] pb-32 pt-4 sm:pb-40">

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">

        <div
          data-aos="scale"
          className="aos-scale relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-[#C4175A]/10 via-white/[0.025] to-white/[0.015] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.3)] sm:p-12"
        >

          {/* Glow */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-[#C4175A]/10 blur-3xl" />

          <div className="relative">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C4175A]/20 bg-[#C4175A]/10">
              <ShieldCheck
                size={19}
                className="text-[#df7e9d]"
                strokeWidth={1.5}
              />
            </div>

            <span className="mt-6 block text-[9px] font-bold uppercase tracking-[0.3em] text-[#C4175A]">
              A little reminder
            </span>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Please verify your details.
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-[11px] leading-6 text-white/30 sm:text-[12px]">
              Before completing any transfer, carefully confirm that the
              payment details match the official information displayed on
              this page.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function PaymentPlans() {

  useSoftAOS();

  return (
    <Layout>

      <style jsx global>{`

        body {
          background: #080d16;
          color: white;
        }

        .aos-fade,
        .aos-scale,
        .aos-reveal {
          opacity: 0;
          transition:
            opacity 0.8s ease,
            transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .aos-fade {
          transform: translateY(28px);
        }

        .aos-scale {
          transform: scale(0.97);
        }

        .aos-reveal {
          transform: translateY(20px);
        }

        .aos-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        ::selection {
          background: rgba(196, 23, 90, 0.35);
          color: white;
        }

      `}</style>

      <main className="min-h-screen bg-[#080d16]">

        {/* 01 — HERO */}
        <HeroSection />

        {/* 02 — PAYMENT METHODS */}
        <PaymentMethods />

        {/* 03 — PROCESS */}
        <PaymentProcess />

        {/* 04 — FINAL NOTE */}
        <PaymentNote />

      </main>

    </Layout>
  );
}