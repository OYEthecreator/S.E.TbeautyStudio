import React, { useEffect } from 'react';
import Layout from '../components/Layout';
import {
  ArrowDown,
  ArrowUpRight,
  LockKeyhole,
  ShoppingBag,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';


// ─────────────────────────────────────────────────────────────────────────────
// SOFT AOS
// ─────────────────────────────────────────────────────────────────────────────

const useSoftAOS = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px',
      }
    );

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
    <section className="relative isolate min-h-[78vh] overflow-hidden bg-[#080d16]">

      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute -left-[15%] -top-[20%] h-[40rem] w-[40rem] rounded-full bg-[#C4175A]/10 blur-[150px]" />

        <div className="absolute -right-[18%] top-[5%] h-[38rem] w-[38rem] rounded-full bg-[#263d6c]/20 blur-[150px]" />

        <div className="absolute bottom-[-25%] left-[35%] h-[30rem] w-[30rem] rounded-full bg-[#C4175A]/5 blur-[130px]" />

      </div>


      {/* Fine editorial grid */}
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


      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_5%,#080d16_88%)]" />


      {/* Top line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C4175A]/40 to-transparent" />


      <div className="relative mx-auto flex min-h-[78vh] max-w-[1500px] items-center px-5 py-28 sm:px-8 lg:px-12">

        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">


          {/* LEFT */}
          <div className="aos-reveal">

            <div className="mb-8 flex items-center gap-4">

              <span className="bg-gradient-to-r from-[#C4175A] via-[#e36a91] to-[#f0c2b7] bg-clip-text text-[9px] font-bold tracking-[0.38em] text-transparent sm:text-[10px]">
                PRIVATE SHOPPING SPACE
              </span>

              <span className="h-px w-10 bg-gradient-to-r from-[#C4175A]/70 to-transparent sm:w-16" />

              <span className="text-[8px] font-semibold uppercase tracking-[0.28em] text-white/25">
                Cart
              </span>

            </div>


            <h1 className="max-w-5xl text-[clamp(4rem,10vw,9.5rem)] font-black leading-[0.76] tracking-[-0.075em] text-white">

              Your

              <br />

              <span className="bg-gradient-to-r from-[#C4175A] via-[#e06a90] to-[#f1c4b8] bg-clip-text font-light italic text-transparent">
                beauty Collection.
              </span>

            </h1>


            <p className="mt-9 max-w-lg text-[12px] leading-7 text-white/35 sm:text-[13px]">
              The pieces you love deserve a place that remembers them.
              Sign in to keep your selections connected to your account
              and continue whenever you're ready.
            </p>


            {/* Mobile actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:hidden">

              <Link
                to="/login"
                className="group flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#C4175A] to-[#a9164f] px-7 text-[9px] font-bold uppercase tracking-[0.22em] text-white shadow-[0_15px_40px_rgba(196,23,90,0.2)] transition-all duration-300 hover:-translate-y-0.5"
              >
                Sign In

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>


              <Link
                to="/login"
                className="flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] px-7 text-[9px] font-bold uppercase tracking-[0.22em] text-white/60 transition-all duration-300 hover:border-[#C4175A]/40 hover:bg-[#C4175A]/5 hover:text-white"
              >
                Create Account
              </Link>

            </div>

          </div>


          {/* RIGHT — SHOPPING BAG COMPOSITION */}
          <div
            className="aos-scale relative hidden lg:block"
            style={{ transitionDelay: '150ms' }}
          >

            {/* Giant background word */}
            <div className="pointer-events-none absolute -right-16 -top-24 select-none text-[11rem] font-black leading-none tracking-[-0.12em] text-white/[0.018]">
              COLLECTION
            </div>


            <div className="relative mx-auto max-w-[450px]">


              {/* Vertical editorial line */}
              <div className="absolute -left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C4175A]/30 to-transparent" />


              {/* Main composition */}
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.09] bg-gradient-to-br from-white/[0.065] via-white/[0.025] to-transparent shadow-[0_40px_100px_rgba(0,0,0,0.4)] backdrop-blur-2xl">


                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/[0.07] px-7 py-6">

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C4175A]/20 bg-[#C4175A]/10">

                      <ShoppingBag
                        size={14}
                        className="text-[#df7898]"
                        strokeWidth={1.5}
                      />

                    </div>

                    <div>

                      <span className="block text-[7px] font-bold uppercase tracking-[0.25em] text-white/20">
                        Personal Collection
                      </span>

                      <span className="mt-1 block text-[11px] font-semibold text-white/70">
                        My Shopping Bag
                      </span>

                    </div>

                  </div>


                  <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/20">
                    Private
                  </span>

                </div>


                {/* Editorial product silhouettes */}
                <div className="relative px-7 py-8">


                  {/* Product 01 */}
                  <div className="relative flex items-center gap-5 border-b border-white/[0.06] pb-7">

                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#1a2230] to-[#0b1019]">

                      <div className="absolute left-1/2 top-1/2 h-12 w-8 -translate-x-1/2 -translate-y-1/2 rounded-[40%] bg-gradient-to-br from-white/10 to-white/[0.02] blur-[0.2px]" />

                      <Sparkles
                        size={10}
                        className="absolute right-2 top-2 text-[#C4175A]/60"
                      />

                    </div>


                    <div className="min-w-0">

                      <span className="text-[7px] font-bold uppercase tracking-[0.25em] text-[#C4175A]/70">
                        Selection 01
                      </span>

                      <p className="mt-2 text-[11px] font-semibold text-white/55">
                        Your chosen product
                      </p>

                      <p className="mt-1 text-[8px] text-white/20">
                        Saved to your account
                      </p>

                    </div>

                  </div>


                  {/* Product 02 */}
                  <div className="relative flex items-center gap-5 py-7">

                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#171e2a] to-[#0a0f18]">

                      <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]" />

                      <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C4175A]/10 blur-sm" />

                    </div>


                    <div className="min-w-0">

                      <span className="text-[7px] font-bold uppercase tracking-[0.25em] text-white/20">
                        Selection 02
                      </span>

                      <p className="mt-2 text-[11px] font-semibold text-white/45">
                        More pieces can live here
                      </p>

                      <p className="mt-1 text-[8px] text-white/20">
                        Your Collection grows with you
                      </p>

                    </div>

                  </div>


                  {/* Account lock */}
                  <div className="border-t border-white/[0.07] pt-7">

                    <div className="flex items-center gap-4">

                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#C4175A]/20 bg-[#C4175A]/10">

                        <LockKeyhole
                          size={14}
                          className="text-[#dc7c9b]"
                          strokeWidth={1.5}
                        />

                      </div>


                      <div>

                        <p className="text-[10px] font-semibold text-white/60">
                          Your Collection is private.
                        </p>

                        <p className="mt-1 text-[8px] leading-4 text-white/25">
                          Sign in to keep your selections.
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              </div>


              {/* Floating label */}
              <div className="absolute -bottom-7 -left-5 rounded-full border border-white/[0.08] bg-[#0b111c]/90 px-5 py-3 shadow-2xl backdrop-blur-xl">

                <div className="flex items-center gap-2">

                  <span className="h-1.5 w-1.5 rounded-full bg-[#C4175A] shadow-[0_0_12px_rgba(196,23,90,0.8)]" />

                  <span className="text-[7px] font-bold uppercase tracking-[0.25em] text-white/30">
                    Account required
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* Scroll cue */}
        <div className="absolute bottom-8 left-5 hidden items-center gap-4 sm:left-8 lg:flex lg:left-12">

          <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/20">
            Discover
          </span>

          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/25">
            <ArrowDown size={11} />
          </div>

        </div>

      </div>


      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080d16] to-transparent" />

    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// ACCOUNT BENEFITS
// ─────────────────────────────────────────────────────────────────────────────

function AccountSection() {
  const items = [
    {
      number: '01',
      title: 'Keep your Selections',
      description:
        'Your selected products can stay connected to your account instead of disappearing when you leave.',
    },
    {
      number: '02',
      title: 'Continue anytime',
      description:
        'Come back whenever you are ready and pick up where you left off.',
    },
    {
      number: '03',
      title: 'A smoother checkout',
      description:
        'Keep your account and purchase details together as the store becomes fully connected.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#080d16] py-28 sm:py-36">

      <div className="pointer-events-none absolute -right-[15%] top-[10%] h-[32rem] w-[32rem] rounded-full bg-[#C4175A]/6 blur-[140px]" />


      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">


        <div className="aos-fade mb-16 sm:mb-20">

          <div className="mb-8 flex items-center gap-4">

            <span className="bg-gradient-to-r from-[#C4175A] to-[#efb6b5] bg-clip-text text-[10px] font-bold tracking-[0.3em] text-transparent">
              01
            </span>

            <span className="h-px w-12 bg-gradient-to-r from-[#C4175A]/60 to-transparent" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/25">
              Why create an account
            </span>

          </div>


          <h2 className="max-w-4xl text-[clamp(3rem,7vw,6rem)] font-black leading-[0.84] tracking-[-0.06em] text-white">

            Your shopping

            <br />

            <span className="bg-gradient-to-r from-[#C4175A] via-[#e16b90] to-[#f0c0b6] bg-clip-text font-light italic text-transparent">
              stays yours.
            </span>

          </h2>


          <p className="mt-8 max-w-xl text-[12px] leading-7 text-white/30 sm:text-[13px]">
            A future where your selections, purchases and beauty essentials
            stay connected to you.
          </p>

        </div>


        {/* Editorial sequence */}
        <div className="relative">

          <div className="absolute left-[8%] right-[8%] top-[31px] hidden h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent md:block" />


          <div className="grid grid-cols-1 md:grid-cols-3 md:gap-10">

            {items.map((item, index) => (

              <div
                key={item.number}
                data-aos="fade-up"
                className="aos-fade group relative border-b border-white/[0.07] py-9 first:pt-0 last:border-b-0 md:border-b-0 md:py-0"
                style={{ transitionDelay: `${index * 130}ms` }}
              >

                <div className="relative z-10 flex h-[62px] w-[62px] items-center justify-center rounded-full border border-white/[0.09] bg-[#080d16] transition-all duration-500 group-hover:border-[#C4175A]/40">

                  <span className="bg-gradient-to-r from-[#C4175A] to-[#efb6b5] bg-clip-text text-[9px] font-bold tracking-[0.15em] text-transparent">
                    {item.number}
                  </span>

                </div>


                <div className="mt-7">

                  <h3 className="text-xl font-semibold tracking-tight text-white/75 sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-[11px] leading-6 text-white/25">
                    {item.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// LOGIN GATE
// ─────────────────────────────────────────────────────────────────────────────

function LoginGate() {
  return (
    <section className="relative overflow-hidden bg-[#070c15] py-20 sm:py-28 lg:py-36">

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C4175A]/7 blur-[150px]" />


      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">

        <div
          data-aos="scale"
          className="aos-scale relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.065] via-white/[0.025] to-transparent shadow-[0_40px_120px_rgba(0,0,0,0.35)]"
        >

          {/* Giant background typography */}
          <div className="pointer-events-none absolute -right-10 top-8 select-none text-[9rem] font-black leading-none tracking-[-0.1em] text-white/[0.018] sm:text-[15rem]">
            BAG
          </div>


          <div className="relative px-7 py-14 text-center sm:px-12 sm:py-20 lg:px-20 lg:py-24">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C4175A]/20 bg-[#C4175A]/10 shadow-[0_0_40px_rgba(196,23,90,0.08)]">

              <UserRound
                size={21}
                className="text-[#df829f]"
                strokeWidth={1.4}
              />

            </div>


            <div className="mt-8">

              <span className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#C4175A]">
                Your shopping space
              </span>


              <h2 className="mx-auto mt-4 max-w-3xl text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[0.88] tracking-[-0.055em] text-white">

                Your Collection is waiting.

                <br />

                <span className="bg-gradient-to-r from-[#C4175A] via-[#e16a90] to-[#f0c0b6] bg-clip-text font-light italic text-transparent">
                  Keep it yours.
                </span>

              </h2>


              <p className="mx-auto mt-7 max-w-xl text-[11px] leading-6 text-white/30 sm:text-[12px] sm:leading-7">
                Sign in or create an account to keep your selected products
                connected to you and continue shopping whenever you're ready.
              </p>

            </div>


            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

              <Link
                to="/login"
                className="group flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#C4175A] to-[#a9164f] px-8 text-[9px] font-bold uppercase tracking-[0.22em] text-white shadow-[0_15px_45px_rgba(196,23,90,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_55px_rgba(196,23,90,0.3)] sm:w-auto"
              >
                Sign In

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>


              <Link
                to="/login"
                className="flex min-h-12 w-full items-center justify-center rounded-full border border-white/10 bg-white/[0.025] px-8 text-[9px] font-bold uppercase tracking-[0.22em] text-white/55 transition-all duration-300 hover:border-[#C4175A]/40 hover:bg-[#C4175A]/5 hover:text-white sm:w-auto"
              >
                Create Account
              </Link>

            </div>


            <div className="mt-9 flex items-center justify-center gap-2">

              <LockKeyhole
                size={11}
                className="text-white/20"
                strokeWidth={1.5}
              />

              <span className="text-[7px] font-semibold uppercase tracking-[0.25em] text-white/20">
                Your shopping information stays private
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// BOTTOM CTA
// ─────────────────────────────────────────────────────────────────────────────

function BottomCTA() {
  return (
    <section className="relative overflow-hidden bg-[#080d16] pb-28 pt-4 sm:pb-36">

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        <div className="aos-fade flex flex-col gap-8 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/20">
              Keep exploring
            </span>

            <p className="mt-2 text-[12px] text-white/35">
              Discover something worth adding to your Collection.
            </p>

          </div>


          <div className="flex flex-col gap-3 sm:flex-row">

            <Link
              to="/shop"
              className="group flex items-center justify-center gap-3 rounded-full border border-white/10 px-6 py-3 text-[8px] font-bold uppercase tracking-[0.22em] text-white/40 transition-all duration-300 hover:border-[#C4175A]/30 hover:text-white"
            >
              Continue Shopping

              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>


            <Link
              to="/"
              className="group flex items-center justify-center gap-3 rounded-full bg-white/[0.04] px-6 py-3 text-[8px] font-bold uppercase tracking-[0.22em] text-white/40 transition-all duration-300 hover:bg-[#C4175A]/10 hover:text-white"
            >
              Return Home

              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function Cart() {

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
            opacity 0.85s ease,
            transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .aos-fade {
          transform: translateY(28px);
        }

        .aos-scale {
          transform: scale(0.96);
        }

        .aos-reveal {
          transform: translateY(24px);
        }

        .aos-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        ::selection {
          background: rgba(196, 23, 90, 0.35);
          color: white;
        }

        @media (prefers-reduced-motion: reduce) {
          .aos-fade,
          .aos-scale,
          .aos-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }

      `}</style>


      <main className="min-h-screen overflow-hidden bg-[#080d16]">

        {/* 01 — HERO */}
        <HeroSection />

        {/* 02 — ACCOUNT BENEFITS */}
        <AccountSection />

        {/* 03 — LOGIN / SIGNUP */}
        <LoginGate />

        {/* 04 — FINAL CTA */}
        <BottomCTA />

      </main>

    </Layout>
  );
}