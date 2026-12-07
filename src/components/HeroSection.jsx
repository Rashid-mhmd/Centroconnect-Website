import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe2, ShieldCheck, Ship, Anchor } from 'lucide-react';

export function HeroSection({ heroImageSrc }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#01569D] text-white"
    >
      {/* Background photographic layer with deep-blue corporate tint */}
      <div className="absolute inset-0">
        {heroImageSrc && (
          <img
            src={heroImageSrc}
            alt="International shipping containers and global maritime cargo port"
            className="h-full w-full object-cover object-center opacity-35"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0D2B45]/95 via-[#01569D]/90 to-[#3F6DCD]/75"
        />
        {/* Subtle architectural grid pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #93CFF4 1px, transparent 1px), linear-gradient(to bottom, #93CFF4 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Minimal animated global connection lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M 620 520 Q 920 190 1320 260"
          stroke="url(#heroRoute1)"
          strokeWidth="1.75"
          strokeDasharray="6 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M 740 590 Q 1050 310 1380 430"
          stroke="url(#heroRoute2)"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.6, delay: 0.3, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="heroRoute1" x1="620" y1="520" x2="1320" y2="260" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4EB9F4" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#93CFF4" stopOpacity="0.9" />
            <stop offset="1" stopColor="#4EB9F4" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="heroRoute2" x1="740" y1="590" x2="1380" y2="430" gradientUnits="userSpaceOnUse">
            <stop stopColor="#93CFF4" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#4EB9F4" stopOpacity="0.85" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container-corporate relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Messaging */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#93CFF4]/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#93CFF4] backdrop-blur-sm"
            >
              <Globe2 className="h-3.5 w-3.5 text-[#4EB9F4]" aria-hidden="true" />
              Global Sourcing &amp; Export Solutions
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
            >
              Global Sourcing
              <span className="mt-1 block text-[#93CFF4]">
                Made Simple and Seamless.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Welcome to Centro Connect, where we redefine how businesses source
              globally — bridging trusted suppliers and visionary entrepreneurs
              through technology, transparency, and trust. We believe in
              simplifying trade and empowering growth, one reliable connection at
              a time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4EB9F4] px-6 py-3.5 text-sm font-semibold text-[#172B3A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#93CFF4] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#01569D]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#93CFF4]"
              >
                Contact Us
              </a>
            </motion.div>
          </div>

          {/* Right Column: Subtle Framed Visual + Floating Trade Pillar Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Framed Trade Hub Card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0D2B45]">
                  {heroImageSrc ? (
                    <img
                      src={heroImageSrc}
                      alt="Cargo vessel and international container terminal"
                      className="h-full w-full object-cover saturate-[0.82] contrast-[1.04] transition-transform duration-700 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#01569D] to-[#172B3A]">
                      <Globe2 className="h-24 w-24 text-[#93CFF4]/40" aria-hidden="true" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#01569D]/20 mix-blend-multiply"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D2B45]/85 via-[#01569D]/20 to-[#4EB9F4]/10"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-[#0D2B45]/75 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4EB9F4]/20 text-[#93CFF4]">
                        <Ship className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#93CFF4]">
                          End-to-End Trade
                        </p>
                        <p className="text-sm font-medium text-white">
                          From Single Pieces to Container Loads
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle Floating Pill 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-4 flex items-center gap-3 rounded-xl border border-white/20 bg-white/95 px-4 py-3 text-[#172B3A] shadow-lg sm:absolute sm:-left-6 sm:top-6 sm:mt-0"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F9FC] text-[#01569D]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#01569D]">Verified Sourcing</p>
                  <p className="text-xs text-[#172B3A]/75">Quality &amp; Transparency</p>
                </div>
              </motion.div>

              {/* Subtle Floating Pill 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-3 flex items-center gap-3 rounded-xl border border-[#93CFF4]/40 bg-[#0D2B45]/90 px-4 py-3 text-white shadow-lg backdrop-blur-md sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3F6DCD]/30 text-[#4EB9F4]">
                  <Anchor className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#93CFF4]">Global Connectivity</p>
                  <p className="text-xs text-white/85">Reliable Export Logistics</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
