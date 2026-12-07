import React from 'react';
import { Eye, Compass } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './BrandElements';

export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="section-padding border-y border-[#93CFF4]/30 bg-[#F5F9FC]"
    >
      <div className="container-corporate">
        <Reveal>
          <SectionHeader
            eyebrow="Our Purpose"
            title="Guided by Vision. Driven by Mission."
            subtitle="Every partnership is anchored in long-term reliability, clarity, and international service excellence."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Vision Card */}
          <Reveal delay={0.05}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#93CFF4]/60 bg-gradient-to-br from-white via-[#F5F9FC] to-[#93CFF4]/20 p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#4EB9F4] hover:shadow-card-hover sm:p-10">
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#01569D] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Eye className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3F6DCD]">
                    01 / Purpose
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#01569D]">
                  OUR VISION
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#172B3A]/85 sm:text-lg">
                  To be the most trusted sourcing partner for global businesses
                  by providing flexible, reliable, and cost-effective export
                  solutions.
                </p>
              </div>
              <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-[#01569D] to-[#4EB9F4] transition-all duration-300 group-hover:w-28" />
            </article>
          </Reveal>

          {/* Mission Card */}
          <Reveal delay={0.12}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#93CFF4]/60 bg-gradient-to-br from-white via-[#F5F9FC] to-[#4EB9F4]/15 p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#3F6DCD] hover:shadow-card-hover sm:p-10">
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3F6DCD] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Compass className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#01569D]">
                    02 / Commitment
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#01569D]">
                  OUR MISSION
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#172B3A]/85 sm:text-lg">
                  To simplify international trade through transparent processes
                  and exceptional service quality.
                </p>
              </div>
              <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-[#3F6DCD] to-[#93CFF4] transition-all duration-300 group-hover:w-28" />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
