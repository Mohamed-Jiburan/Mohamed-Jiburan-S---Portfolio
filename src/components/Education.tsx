import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`border-b border-[#E7E9E4] bg-[#F8F8F4] py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <SectionHeader label={EDUCATION.sectionLabel} heading={EDUCATION.heading} />
          </div>

          <div className="lg:col-span-8">
            <div className="relative pl-7 sm:pl-9 border-l border-[#E7E9E4] space-y-10">
              {EDUCATION.items.map((item, idx) => (
                <article
                  key={item.institution}
                  className="relative rounded-xl border border-[#E7E9E4] bg-[#FFFFFF] p-6 sm:p-8"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[35px] sm:-left-[43px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#F8F8F4] ${
                      idx === 0 ? 'bg-[#5C745F]' : 'bg-[#849C87]'
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#5C745F]">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        <span>Education 0{idx + 1}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#242824]">
                        {item.institution}
                      </h3>
                    </div>

                    <div className="rounded-md border border-[#E7E9E4] bg-[#F8F8F4] px-3.5 py-1.5 text-sm font-medium text-[#242824]">
                      <span className="text-[#777C77]">{item.metricLabel}: </span>
                      <span className="font-semibold text-[#242824]">{item.metricValue}</span>
                    </div>
                  </div>

                  <p className="mt-3 text-base font-medium text-[#242824]">{item.degree}</p>

                  <div className="mt-5 pt-4 border-t border-[#E7E9E4] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#777C77]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#849C87]" aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#849C87]" aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
