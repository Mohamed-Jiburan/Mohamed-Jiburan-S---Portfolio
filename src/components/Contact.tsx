import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`bg-[#F8F8F4] py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <SectionHeader
              label={CONTACT.sectionLabel}
              heading={CONTACT.heading}
              description={CONTACT.description}
            />

            <div className="rounded-xl border border-[#E7E9E4] bg-[#FFFFFF] p-6 sm:p-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#5C745F] mb-4">
                Open to opportunities in
              </p>
              <ul className="space-y-3">
                {CONTACT.opportunities.map((opportunity) => (
                  <li
                    key={opportunity}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#242824]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#849C87]"
                      aria-hidden="true"
                    />
                    <span>{opportunity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Direct Contact Channels */}
          <div className="lg:col-span-6 lg:pt-6">
            <div className="rounded-xl border border-[#E7E9E4] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#777C77]">
                  Direct Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-display text-lg sm:text-xl font-semibold text-[#242824] hover:text-[#5C745F] transition-colors break-all"
                  >
                    {CONTACT.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E7E9E4] bg-[#F8F8F4] px-3 py-1.5 text-xs font-medium text-[#242824] hover:border-[#849C87] hover:text-[#5C745F] transition-colors"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5C745F]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#E7E9E4] pt-6 space-y-3">
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-[#E7E9E4] bg-[#F8F8F4] px-4 py-3.5 text-sm font-medium text-[#242824] hover:border-[#849C87] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[#5C745F]" aria-hidden="true" />
                    <span>LinkedIn — linkedin.com/in/jiburan-s</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#777C77] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5C745F]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-[#E7E9E4] bg-[#F8F8F4] px-4 py-3.5 text-sm font-medium text-[#242824] hover:border-[#849C87] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Github className="h-4 w-4 text-[#5C745F]" aria-hidden="true" />
                    <span>GitHub — github.com/Mohamed-Jiburan</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#777C77] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5C745F]"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={`mailto:${CONTACT.email}?subject=Opportunity%20%E2%80%94%20Mohamed%20Jiburan%20S`}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#242824] px-6 py-3.5 text-sm font-medium text-[#F8F8F4] transition-colors duration-200 hover:bg-[#5C745F]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send a Message via Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
