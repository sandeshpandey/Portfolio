"use client";

import { projects, type Project, type ProjectIcon } from "@/data/resume";
import { Reveal } from "./Reveal";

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
    strokeWidth: 1.5,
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const title = (
    <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
      {project.name}
      <span
        className="inline-block translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
        aria-hidden
      >
        →
      </span>
    </h3>
  );

  return (
    <Reveal delay={index * 0.06}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20">
        <div
          className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br ${project.coverGradient}`}
        >
          <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" aria-hidden />
          <ProjectIconSvg
            icon={project.icon}
            className="relative h-14 w-14 text-accent/70 transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            {project.company}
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
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-1 text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-xs font-medium text-accent transition-colors hover:text-accent-hover"
              >
                Visit site
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-accent">Work</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Selected projects
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Highlights from recent freelance and full-time work across healthcare,
            fintech, motorsport compliance, and custom mobile apps.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
