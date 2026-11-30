import { ArrowRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { navigateToSection } from '../utils/navigation';

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-[#E7E9E4] bg-[#F8F8F4] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-7 hero-fade-in">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#849C87]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5C745F]">
                {PROFILE.heroLabel}
              </p>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#242824]">
              {PROFILE.heroHeading}
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-[1.7] text-[#777C77]">
              {PROFILE.heroDescription}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#242824]">
              <MapPin className="h-4 w-4 shrink-0 text-[#5C745F]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="/projects"
                onClick={(e) => navigateToSection('projects', e)}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#242824] px-6 py-3.5 text-sm font-medium text-[#F8F8F4] transition-colors duration-200 hover:bg-[#5C745F]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#E7E9E4] bg-[#FFFFFF] px-6 py-3.5 text-sm font-medium text-[#242824] transition-colors duration-200 hover:border-[#849C87] hover:text-[#5C745F]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="mt-9 pt-6 border-t border-[#E7E9E4] flex items-center gap-3 text-sm text-[#777C77]">
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#849C87]"
                aria-hidden="true"
              />
              <span>{PROFILE.availability}</span>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5 hero-fade-in-delay">
            <div className="mx-auto max-w-md lg:max-w-none">
              <div className="rounded-xl border border-[#E7E9E4] bg-[#FFFFFF] p-2.5 sm:p-3">
                <div className="overflow-hidden rounded-lg bg-[#E7E9E4]/40 aspect-[1024/999]">
                  <img
                    src={PROFILE.photoSrc}
                    alt={PROFILE.photoAlt}
                    width={1024}
                    height={999}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
