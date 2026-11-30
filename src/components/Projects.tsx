import { useState } from 'react';
import { ArrowUpRight, Award, ChevronDown, ChevronUp, Github, Layers } from 'lucide-react';
import { PROJECTS, PROJECTS_SECTION, type ProjectItem } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ProjectVisualPlaceholder } from './ProjectVisualPlaceholder';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="projects"
      ref={ref}
      className={`border-b border-[#E7E9E4] bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 reveal-section ${isVisible ? 'is-visible' : ''
        }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          label={PROJECTS_SECTION.sectionLabel}
          heading={PROJECTS_SECTION.heading}
          description={PROJECTS_SECTION.description}
        />

        <div className="space-y-16 lg:space-y-24">
          {PROJECTS.map((project, index) => (
            <ProjectRow key={project.number} project={project} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, reversed }: { project: ProjectItem; reversed: boolean }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-10 first:pt-0 border-t first:border-t-0 border-[#E7E9E4]">
      {/* Visual Column */}
      <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
        <div className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          <ProjectVisualPlaceholder
            variant={project.visualVariant}
            projectNumber={project.number}
            title={project.title}
            screenshotSrc={project.screenshotSrc}
            screenshotAlt={project.screenshotAlt}
          />
        </div>
      </div>

      {/* Content Column */}
      <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#777C77]">
          <span className="text-[#5C745F]">Project {project.number}</span>
          {project.date ? (
            <>
              <span aria-hidden="true" className="text-[#E7E9E4]">
                /
              </span>
              <span>{project.date}</span>
            </>
          ) : null}
        </div>

        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#242824]">
          {project.title}
        </h3>

        <p className="mt-1 text-sm sm:text-base font-medium text-[#5C745F]">
          {project.subtitle}
        </p>

        {project.achievement ? (
          <div className="mt-3 inline-flex items-center gap-2 rounded-md border border-[#849C87]/50 bg-[#F8F8F4] px-3 py-1.5 text-xs font-medium text-[#242824]">
            <Award className="h-3.5 w-3.5 text-[#5C745F]" aria-hidden="true" />
            <span>{project.achievement}</span>
          </div>
        ) : null}

        <p className="mt-4 text-base leading-[1.7] text-[#777C77]">{project.description}</p>

        {/* Expandable Key Contributions */}
        <div className="mt-5 rounded-lg border border-[#E7E9E4] bg-[#F8F8F4]/70">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold tracking-[0.12em] uppercase text-[#242824] hover:text-[#5C745F] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#5C745F]" aria-hidden="true" />
              <span>Key Contributions ({project.contributions.length})</span>
            </span>
            {expanded ? (
              <ChevronUp className="h-4 w-4 text-[#777C77]" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#777C77]" aria-hidden="true" />
            )}
          </button>

          {expanded ? (
            <ul className="border-t border-[#E7E9E4] px-4 py-3.5 space-y-2.5">
              {project.contributions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#242824]">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#849C87]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#E7E9E4] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#242824]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* GitHub Repository Link */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 rounded-md border border-[#E7E9E4] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#242824] hover:border-[#849C87] hover:text-[#5C745F] transition-colors"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View on GitHub</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#777C77] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#5C745F]"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}

