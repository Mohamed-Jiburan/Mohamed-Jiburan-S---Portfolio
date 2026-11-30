import { EXPERTISE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';

export function Expertise() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="expertise"
      ref={ref}
      className={`border-b border-[#E7E9E4] bg-[#F8F8F4] py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-xl">
          <SectionHeader label={EXPERTISE.sectionLabel} heading={EXPERTISE.heading} />
        </div>

        {/* Clean editorial horizontal rule below section heading */}
        <div className="border-t border-[#242824]/45 pt-10 sm:pt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-11">
            {EXPERTISE.groups.map((group) => (
              <div
                key={group.category}
                className="flex flex-col pb-9 border-b border-[#E7E9E4]"
              >
                <h3 className="inline-block w-fit pb-2 border-b-[1.5px] border-[#849C87] font-display text-base font-semibold tracking-[-0.01em] text-[#242824]">
                  {group.category}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E7E9E4] bg-[#FFFFFF] px-3.5 py-1.5 text-[13.5px] font-medium text-[#242824] shadow-[0_1px_2px_rgba(36,40,36,0.03)] transition-colors duration-150 hover:border-[#849C87]"
                    >
                      <TechIcon name={item} />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
