import React from 'react';
import {
  MessageSquareText,
  ClipboardCheck,
  Handshake,
  Settings2,
  PackageCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content';
import { Reveal, viewportConfig } from './MotionPrimitives';
import { SectionHeader } from './BrandElements';

const ICON_MAP = {
  inquiry: MessageSquareText,
  evaluation: ClipboardCheck,
  negotiation: Handshake,
  execution: Settings2,
  delivery: PackageCheck,
};

export function ProcessSection() {
  return (
    <section
      id="process"
      className="section-padding border-y border-[#93CFF4]/30 bg-[#F5F9FC]"
    >
      <div className="container-corporate">
        <Reveal>
          <SectionHeader
            eyebrow="Our Process"
            title="A Simple Process. A Seamless Experience."
            subtitle="We make global sourcing straightforward through a transparent and structured process."
          />
        </Reveal>

        {/* Desktop Horizontal Timeline */}
        <div className="relative mt-16 hidden lg:block">
          {/* Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-9 h-0.5 bg-[#93CFF4]/60"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportConfig}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#01569D] via-[#3F6DCD] to-[#4EB9F4]"
            />
          </div>

          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = ICON_MAP[step.id] || MessageSquareText;
              return (
                <Reveal key={step.id} delay={idx * 0.1} className="relative flex flex-col items-center text-center">
                  {/* Numbered Circle */}
                  <div className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-4 border-[#F5F9FC] bg-gradient-to-br from-[#01569D] to-[#3F6DCD] text-white shadow-md">
                    <span className="font-display text-lg font-bold tracking-tight">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Card */}
                  <div className="mt-6 flex h-full w-full flex-col items-center rounded-2xl border border-[#01569D]/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#4EB9F4] hover:shadow-card-hover">
                    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F9FC] text-[#01569D]">
                      <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#01569D]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#172B3A]/75">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="relative mt-12 space-y-6 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-7 top-8 w-0.5 bg-gradient-to-b from-[#01569D] via-[#3F6DCD] to-[#4EB9F4]"
          />

          {PROCESS_STEPS.map((step, idx) => {
            const Icon = ICON_MAP[step.id] || MessageSquareText;
            return (
              <Reveal key={step.id} delay={idx * 0.06} className="relative flex items-start gap-5 pl-0">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-[#F5F9FC] bg-gradient-to-br from-[#01569D] to-[#3F6DCD] text-white shadow-sm">
                  <span className="font-display text-sm font-bold">{step.number}</span>
                </div>

                <div className="flex-1 rounded-2xl border border-[#01569D]/10 bg-white p-5 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F9FC] text-[#01569D]">
                      <Icon className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#01569D]">
                      {step.number}. {step.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#172B3A]/75">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
