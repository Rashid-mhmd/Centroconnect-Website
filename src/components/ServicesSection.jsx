import React from 'react';
import {
  SearchCheck,
  FileCheck2,
  Boxes,
  Truck,
  Headphones,
  ShieldPlus,
} from 'lucide-react';
import { SERVICES } from '../data/content';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './BrandElements';

const ICON_MAP = {
  'global-sourcing': SearchCheck,
  'export-solutions': FileCheck2,
  'flexible-orders': Boxes,
  'quick-delivery': Truck,
  'customer-support': Headphones,
  'reliable-support': ShieldPlus,
};

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-corporate">
        <Reveal>
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive Sourcing & Export Solutions"
            subtitle="From finding the right suppliers to delivering products across borders, we simplify every step of your global trade journey."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.id] || SearchCheck;
            const isSoft = service.variant === 'soft';

            return (
              <Reveal key={service.id} delay={idx * 0.06}>
                <article
                  className={`group relative flex h-full flex-col justify-between rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4EB9F4] hover:shadow-card-hover ${
                    isSoft
                      ? 'border-[#93CFF4]/60 bg-[#F5F9FC] shadow-card'
                      : 'border-[#01569D]/12 bg-white shadow-card'
                  }`}
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isSoft
                            ? 'bg-white text-[#01569D] ring-1 ring-[#93CFF4]/60 group-hover:bg-[#01569D] group-hover:text-white'
                            : 'bg-[#F5F9FC] text-[#3F6DCD] ring-1 ring-[#93CFF4]/60 group-hover:bg-[#01569D] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold tracking-wider text-[#3F6DCD]/80">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#01569D]">
                      {service.number}. {service.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#172B3A]/75">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#01569D]/10 pt-4 text-xs font-semibold uppercase tracking-wider text-[#3F6DCD]">
                    <span>Tailored Trade Execution</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4EB9F4] transition-transform duration-300 group-hover:scale-150" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
