"use client";

import { projects, type Project, type ProjectIcon } from "@/data/resume";
import { ArrowIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProjectIconSvg({
  icon,
  className,
}: {
  icon: ProjectIcon;
  className?: string;
}) {
  const shared = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "health":
      return (
        <svg {...shared}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case "chart":
      return (
        <svg {...shared}>
          <path d="M3 3v18h18" />
          <path d="M7 14l4-4 4 3 5-6" />
        </svg>
      );
    case "flag":
      return (
        <svg {...shared}>
          <path d="M4 21V4" />
          <path d="M4 4h11l-1.5 4L15 12H4" />
        </svg>
      );
    case "phone":
      return (
        <svg {...shared}>
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <path d="M11 18h2" />
        </svg>
      );
  }
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.08em] text-muted-2">
      {tech.join(" · ")}
    </p>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const inner = (
    <article className="group grid overflow-hidden border-y border-border md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div className="cover-panel relative flex aspect-[16/10] items-center justify-center overflow-hidden md:aspect-auto md:min-h-[22rem]">
        <ProjectIconSvg
          icon={project.icon}
          className="relative h-16 w-16 text-accent/80 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-center border-t border-border px-0 py-8 md:border-t-0 md:border-l md:px-10 md:py-12">
        <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-accent">
          01 — Featured
        </p>
        <p className="mt-4 text-sm text-muted">{project.company}</p>
        <h3 className="mt-1 font-display text-[length:var(--text-h3)] font-medium tracking-[var(--tracking-tight)] text-foreground sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-4 max-w-md text-[length:var(--text-body)] leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <TechList tech={project.tech} />
          {project.url ? (
            <span className="inline-flex items-center gap-2 text-sm text-foreground transition-colors duration-300 group-hover:text-accent">
              Visit site
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );

  return (
    <Reveal>
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-sm"
          aria-label={`${project.name} (opens in a new tab)`}
        >
          {inner}
        </a>
      ) : (
        inner
      )}
    </Reveal>
  );
}

function SecondaryProject({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const number = String(index + 2).padStart(2, "0");
  const title = (
    <h3 className="mt-2 font-display text-xl font-medium tracking-[var(--tracking-tight)] text-foreground sm:text-2xl">
      {project.name}
    </h3>
  );

  return (
    <Reveal delay={index * 0.06}>
      <article className="group flex h-full flex-col border-t border-border pt-8">
        <div className="cover-panel relative mb-6 flex aspect-[16/10] items-center justify-center overflow-hidden">
          <ProjectIconSvg
            icon={project.icon}
            className="relative h-10 w-10 text-accent/70 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted-2">
          {number} — {project.company}
        </p>
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm focus-visible:outline-offset-4"
          >
            {title}
          </a>
        ) : (
          title
        )}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-5">
          <TechList tech={project.tech} />
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  const featured = projects.find((project) => project.id === "crypto") ?? projects[0];
  const secondary = projects.filter((project) => project.id !== featured.id);

  return (
    <section id="work" className="section border-t border-border">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            index="01"
            label="Work"
            title="Selected projects"
            description="Highlights from recent freelance and full-time work across healthcare, fintech, motorsport compliance, and custom mobile apps."
          />
        </Reveal>

        <div className="mt-14">
          <FeaturedProject project={featured} />
        </div>

        <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {secondary.map((project, index) => (
            <SecondaryProject key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
