import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="achievements"
      ref={ref}
      className={`border-b border-[#E7E9E4] bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader label={ACHIEVEMENTS.sectionLabel} heading={ACHIEVEMENTS.heading} />

        {/* Major Competition Awards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {ACHIEVEMENTS.awards.map((award) => (
            <article
              key={award.title}
              className="flex flex-col justify-between rounded-xl border border-[#E7E9E4] bg-[#F8F8F4] p-7 sm:p-8 transition-colors duration-200 hover:border-[#849C87]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E7E9E4] bg-[#FFFFFF] text-[#5C745F]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#777C77]">
                    {award.date ?? `Recognition ${award.rank}`}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#242824]">
                  {award.title}
                </h3>

                <p className="mt-2.5 text-base leading-relaxed text-[#777C77]">
                  {award.detail}
                </p>
              </div>

              {award.organizer ? (
                <div className="mt-6 pt-4 border-t border-[#E7E9E4] text-sm font-medium text-[#242824]">
                  {award.organizer}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
