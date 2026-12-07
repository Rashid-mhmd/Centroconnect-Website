import React from 'react';
import { Award, Lightbulb, Clock, Globe2, Users } from 'lucide-react';
import { CORE_VALUES } from '../data/content';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './BrandElements';

const ICON_MAP = {
  quality: Award,
  innovation: Lightbulb,
  reliability: Clock,
  reach: Globe2,
  teamwork: Users,
};

export function CoreValuesSection() {
  return (
    <section
      id="values"
      className="section-padding border-y border-[#93CFF4]/30 bg-[#F5F9FC]"
    >
      <div className="container-corporate">
        <Reveal>
          <SectionHeader
            eyebrow="Our Core Values"
            title="The Values That Drive Us"
            subtitle="Five foundational principles that guide every supplier relationship and shipment we manage."
          />
        </Reveal>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {CORE_VALUES.map((value, idx) => {
            const Icon = ICON_MAP[value.id] || Award;
            return (
              <Reveal
                key={value.id}
                delay={idx * 0.06}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)]"
              >
                <article className="group flex h-full flex-col rounded-2xl border border-[#01569D]/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4EB9F4] hover:shadow-card-hover">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F9FC] text-[#3F6DCD] ring-1 ring-[#93CFF4]/60 transition-colors duration-300 group-hover:bg-[#01569D] group-hover:text-white group-hover:ring-[#01569D]">
                    <Icon className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#01569D]">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#172B3A]/75">
                    {value.description}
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
