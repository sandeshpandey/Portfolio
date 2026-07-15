"use client";

import { experience } from "@/data/resume";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-accent">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Where I&apos;ve worked
          </h2>
        </Reveal>

        <ol className="relative mt-12 space-y-0 border-l border-border pl-6 sm:pl-8">
          {experience.map((role, index) => (
            <li key={role.id} className="relative pb-12 last:pb-0">
              {role.current ? (
                <span
                  className="absolute -left-[1.65rem] top-1.5 flex h-3.5 w-3.5 items-center justify-center sm:-left-[2.15rem]"
                  aria-hidden
                >
                  <span className="absolute h-3.5 w-3.5 rounded-full bg-accent animate-pulse-ring" />
                  <span className="relative h-3.5 w-3.5 rounded-full bg-accent" />
                </span>
              ) : (
                <span
                  className="absolute -left-[1.6rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background sm:-left-[2.1rem]"
                  aria-hidden
                />
              )}
              <Reveal delay={index * 0.04}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {role.role}
                    </h3>
                    <p className="text-sm text-muted">{role.company}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {role.current && (
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                        Current
                      </span>
                    )}
                    <time
                      className={`text-sm ${
                        role.current ? "font-medium text-accent" : "text-muted"
                      }`}
                    >
                      {role.period}
                    </time>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {role.achievements.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-border"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
