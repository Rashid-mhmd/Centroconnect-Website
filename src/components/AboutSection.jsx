import React from 'react';
import { Globe, ShieldCheck, Zap, CheckCircle2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/content';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './BrandElements';

const ICON_MAP = {
  network: Globe,
  transparency: ShieldCheck,
  efficiency: Zap,
};

export function AboutSection({ aboutImageSrc }) {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-corporate">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: High-quality International Trade Image */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-2xl border border-[#93CFF4]/50 bg-[#F5F9FC] sm:block"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[#01569D]/10 bg-[#F5F9FC] shadow-card">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {aboutImageSrc ? (
                    <img
                      src={aboutImageSrc}
                      alt="International trade coordination and global supplier inspection"
                      className="h-full w-full object-cover saturate-[0.82] contrast-[1.05] transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F5F9FC] to-[#93CFF4]/30">
                      <Globe className="h-20 w-20 text-[#01569D]/40" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#01569D]/15 mix-blend-multiply"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#01569D]/25 via-transparent to-[#4EB9F4]/15"
                />
              </div>

              {/* Clean Accent Badge */}
              <div className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-[#93CFF4]/60 bg-white px-4 py-3 shadow-card sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0">
                <CheckCircle2 className="h-5 w-5 text-[#01569D]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#172B3A]">
                  Raw Materials to Finished Goods
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Side: Heading, Copy & 3 Highlights */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <SectionHeader
              eyebrow="About Us"
              title="Connecting Businesses. Simplifying Global Trade."
              align="left"
            />

            <p className="mt-6 text-base leading-relaxed text-[#172B3A]/80 sm:text-lg">
              Centro Connect is your trusted partner in global sourcing and
              export solutions. We connect businesses worldwide to reliable
              suppliers, ensuring quality, transparency, and efficiency in every
              transaction. From raw materials to finished goods, Centro Connect
              simplifies international trade for you.
            </p>

            <div className="mt-8 space-y-4">
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = ICON_MAP[item.id] || Globe;
                return (
                  <div
                    key={item.id}
                    className="group flex items-start gap-4 rounded-xl border border-[#01569D]/10 bg-[#F5F9FC] p-4 transition-all duration-200 hover:border-[#4EB9F4]/60 hover:bg-white hover:shadow-card"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#01569D] shadow-sm ring-1 ring-[#93CFF4]/50 transition-colors group-hover:bg-[#01569D] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#01569D]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#172B3A]/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
