interface SectionHeaderProps {
  label: string;
  heading: string;
  description?: string;
}

export function SectionHeader({ label, heading, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-block h-px w-6 bg-[#849C87]" aria-hidden="true" />
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5C745F]">
          {label}
        </p>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.025em] leading-[1.15] text-[#242824]">
        {heading}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#777C77]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
