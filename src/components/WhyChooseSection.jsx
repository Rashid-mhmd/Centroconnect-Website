import React from 'react';
import { Network, Layers, BadgeDollarSign } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/content';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './BrandElements';

const ICON_MAP = {
  network: Network,
  support: Layers,
  pricing: BadgeDollarSign,
};

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="section-padding bg-white">
      <div className="container-corporate">
        <Reveal>
          <SectionHeader
            eyebrow="Why Centro Connect"
            title="Why Businesses Choose Centro Connect"
            subtitle="Your reliable partner for seamless global sourcing and export solutions."
          />
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.id] || Network;
            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col rounded-2xl border border-[#01569D]/10 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4EB9F4]/70 hover:shadow-card-hover">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F9FC] text-[#01569D] ring-1 ring-[#93CFF4]/60 transition-colors duration-300 group-hover:bg-[#01569D] group-hover:text-white group-hover:ring-[#01569D]">
                    <Icon className="h-7 w-7 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#172B3A] transition-colors group-hover:text-[#01569D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#172B3A]/75">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
