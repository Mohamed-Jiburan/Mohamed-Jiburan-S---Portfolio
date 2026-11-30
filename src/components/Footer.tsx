import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT, FOOTER, NAV_ITEMS } from '../data/portfolioData';
import { navigateToSection } from '../utils/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    navigateToSection('home');
  };

  return (
    <footer className="border-t border-[#E7E9E4] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => navigateToSection('home', e)}
              className="font-display text-sm font-bold tracking-[0.12em] uppercase text-[#242824] hover:text-[#5C745F] transition-colors"
            >
              {FOOTER.brandName}
            </a>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#777C77]">
              {FOOTER.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#777C77] mb-3">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => navigateToSection(item.id, e)}
                    className="text-[#242824] hover:text-[#5C745F] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-5">
            <div className="flex items-center gap-2.5">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E7E9E4] bg-[#F8F8F4] text-[#242824] hover:border-[#849C87] hover:text-[#5C745F] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E7E9E4] bg-[#F8F8F4] text-[#242824] hover:border-[#849C87] hover:text-[#5C745F] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E7E9E4] bg-[#F8F8F4] text-[#242824] hover:border-[#849C87] hover:text-[#5C745F] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-2 rounded-md border border-[#E7E9E4] bg-[#F8F8F4] px-3.5 py-2 text-xs font-medium text-[#242824] hover:border-[#849C87] hover:text-[#5C745F] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E7E9E4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#777C77]">
          <p>&copy; {currentYear} {FOOTER.brandName}. All rights reserved.</p>
          <p>Coimbatore, Tamil Nadu, India.</p>
        </div>
      </div>
    </footer>
  );
}
