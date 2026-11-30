import { ABOUT } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function About() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`border-b border-[#E7E9E4] bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeader label={ABOUT.sectionLabel} heading={ABOUT.heading} />
          </div>

          <div className="lg:col-span-7 lg:pt-2 space-y-6">
            {ABOUT.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'font-display text-xl sm:text-2xl font-medium leading-[1.45] tracking-[-0.015em] text-[#242824]'
                    : 'text-base sm:text-lg leading-[1.75] text-[#777C77]'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
