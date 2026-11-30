import type { ProjectVisualVariant } from '../data/portfolioData';

interface ProjectVisualPlaceholderProps {
  variant: ProjectVisualVariant;
  projectNumber: string;
  title: string;
  screenshotSrc?: string;
  screenshotAlt?: string;
}

/**
 * Reusable project visual slot.
 * Renders a supplied project screenshot when `screenshotSrc` is provided,
 * otherwise renders a clean, neutral Swiss-editorial schematic placeholder.
 */
export function ProjectVisualPlaceholder({
  variant,
  projectNumber,
  title,
  screenshotSrc,
  screenshotAlt,
}: ProjectVisualPlaceholderProps) {
  if (screenshotSrc) {
    return (
      <div className="overflow-hidden rounded-xl border border-[#E7E9E4] bg-[#FFFFFF] p-2">
        <div className="overflow-hidden rounded-lg aspect-[16/10] bg-[#F8F8F4]">
          <img
            src={screenshotSrc}
            alt={screenshotAlt ?? `${title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E7E9E4] bg-[#FFFFFF] p-2.5 sm:p-3">
      <div className="relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#E7E9E4] bg-[#F8F8F4] aspect-[16/10] p-5 sm:p-6">
        {/* Subtle architectural grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(to right, #E7E9E4 1px, transparent 1px), linear-gradient(to bottom, #E7E9E4 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Top Placeholder Header */}
        <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-[0.14em] uppercase text-[#777C77]">
          <span>Project {projectNumber}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E9E4] bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-[#5C745F]">
            Visual Placeholder
          </span>
        </div>

        {/* Center Abstract Domain Schematic (not a fabricated UI screenshot) */}
        <div className="relative z-10 my-auto flex items-center justify-center py-4">
          <ProjectSchematic variant={variant} />
        </div>

        {/* Bottom Caption */}
        <div className="relative z-10 flex items-center justify-between border-t border-[#E7E9E4] pt-3 text-xs text-[#777C77]">
          <span className="truncate font-medium text-[#242824]">{title}</span>
          <span className="shrink-0 pl-3 text-[11px]">Screenshot slot</span>
        </div>
      </div>
    </div>
  );
}

function ProjectSchematic({ variant }: { variant: ProjectVisualVariant }) {
  switch (variant) {
    case 'aura':
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 sm:h-28 w-auto text-[#849C87]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="16" y="20" width="60" height="70" rx="6" className="fill-[#FFFFFF] stroke-[#E7E9E4]" strokeWidth="1.5" />
          <rect x="110" y="20" width="60" height="70" rx="6" className="fill-[#FFFFFF] stroke-[#849C87]" strokeWidth="1.5" />
          <rect x="204" y="20" width="60" height="70" rx="6" className="fill-[#FFFFFF] stroke-[#E7E9E4]" strokeWidth="1.5" />
          <path d="M76 55H110M170 55H204" stroke="#849C87" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M28 60L38 60L43 44L49 70L54 52L59 60H64" stroke="#5C745F" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="140" cy="48" r="10" stroke="#5C745F" strokeWidth="1.5" />
          <path d="M136 48L139 51L145 45" stroke="#5C745F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="124" y1="70" x2="156" y2="70" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
          <line x1="218" y1="45" x2="250" y2="45" stroke="#849C87" strokeWidth="2" strokeLinecap="round" />
          <line x1="218" y1="57" x2="244" y2="57" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
          <line x1="218" y1="69" x2="238" y2="69" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'decision-agent':
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 sm:h-28 w-auto"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="48" cy="55" r="18" className="fill-[#FFFFFF] stroke-[#849C87]" strokeWidth="1.5" />
          <circle cx="48" cy="55" r="5" className="fill-[#5C745F]" />
          <path d="M66 55H112M112 55L146 28H198M112 55H198M112 55L146 82H198" stroke="#849C87" strokeWidth="1.5" />
          <rect x="198" y="16" width="64" height="22" rx="4" className="fill-[#FFFFFF] stroke-[#E7E9E4]" strokeWidth="1.5" />
          <rect x="198" y="44" width="64" height="22" rx="4" className="fill-[#FFFFFF] stroke-[#5C745F]" strokeWidth="1.5" />
          <rect x="198" y="72" width="64" height="22" rx="4" className="fill-[#FFFFFF] stroke-[#E7E9E4]" strokeWidth="1.5" />
          <line x1="210" y1="27" x2="248" y2="27" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
          <line x1="210" y1="55" x2="248" y2="55" stroke="#849C87" strokeWidth="2" strokeLinecap="round" />
          <line x1="210" y1="83" x2="248" y2="83" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'crowdsafety':
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 sm:h-28 w-auto"
          fill="none"
          aria-hidden="true"
        >
          <rect x="34" y="14" width="212" height="82" rx="6" className="fill-[#FFFFFF] stroke-[#E7E9E4]" strokeWidth="1.5" />
          <circle cx="140" cy="55" r="30" stroke="#E7E9E4" strokeWidth="1.25" strokeDasharray="3 3" />
          <circle cx="140" cy="55" r="18" stroke="#849C87" strokeWidth="1.5" />
          <circle cx="140" cy="55" r="4" className="fill-[#5C745F]" />
          <circle cx="90" cy="38" r="3" className="fill-[#849C87]" />
          <circle cx="185" cy="40" r="3" className="fill-[#849C87]" />
          <circle cx="176" cy="74" r="3" className="fill-[#849C87]" />
          <circle cx="98" cy="70" r="3" className="fill-[#849C87]" />
          <line x1="52" y1="55" x2="228" y2="55" stroke="#E7E9E4" strokeWidth="1" />
          <line x1="140" y1="22" x2="140" y2="88" stroke="#E7E9E4" strokeWidth="1" />
        </svg>
      );

    case 'chatgpt-cms':
      return (
        <svg
          viewBox="0 0 280 110"
          className="h-24 sm:h-28 w-auto"
          fill="none"
          aria-hidden="true"
        >
          <rect x="28" y="18" width="96" height="74" rx="6" className="fill-[#FFFFFF] stroke-[#E7E9E4]" strokeWidth="1.5" />
          <line x1="42" y1="36" x2="108" y2="36" stroke="#849C87" strokeWidth="2" strokeLinecap="round" />
          <line x1="42" y1="50" x2="96" y2="50" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
          <line x1="42" y1="64" x2="102" y2="64" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
          <line x1="42" y1="78" x2="84" y2="78" stroke="#E7E9E4" strokeWidth="2" strokeLinecap="round" />
          <path d="M124 55H156" stroke="#849C87" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="156" y="18" width="96" height="74" rx="6" className="fill-[#FFFFFF] stroke-[#849C87]" strokeWidth="1.5" />
          <rect x="170" y="32" width="68" height="14" rx="3" className="fill-[#F8F8F4] stroke-[#E7E9E4]" strokeWidth="1" />
          <rect x="170" y="52" width="68" height="14" rx="3" className="fill-[#F8F8F4] stroke-[#E7E9E4]" strokeWidth="1" />
          <rect x="170" y="72" width="44" height="10" rx="3" className="fill-[#849C87]/25" />
        </svg>
      );
  }
}
