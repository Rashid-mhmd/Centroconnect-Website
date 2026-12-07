import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#01569D] py-20 text-white sm:py-24">
      {/* Subtle Sky Blue Gradient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#01569D] via-[#01569D] to-[#3F6DCD]/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#4EB9F4]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#93CFF4]/15 blur-3xl"
      />

      <div className="container-corporate relative z-10 text-center">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#93CFF4]">
              <Compass className="h-3.5 w-3.5 text-[#4EB9F4]" aria-hidden="true" />
              Partner With Centro Connect
            </span>

            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              LET&apos;S CONNECT YOUR BUSINESS TO THE WORLD.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#93CFF4]/95 sm:text-lg">
              Looking for reliable sourcing and export solutions? Let Centro
              Connect simplify your global trade journey.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4EB9F4] px-7 py-3.5 text-sm font-semibold text-[#172B3A] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#93CFF4] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#01569D]"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#93CFF4]"
              >
                Explore Services
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
