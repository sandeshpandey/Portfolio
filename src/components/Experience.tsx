"use client";

import { experience } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section border-t border-border">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            index="02"
            label="Experience"
            title="Where I've worked"
          />
        </Reveal>

        <ol className="mt-14">
          {experience.map((role) => (
            <li
              key={role.id}
              className="relative grid gap-6 border-t border-border py-10 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-0"
            >
              <div className="flex items-start gap-3 md:block md:pr-10">
                <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0 md:absolute md:left-[16rem] md:top-12 md:-translate-x-1/2">
                  {role.current ? (
                    <>
                      <span className="absolute inset-0 rounded-full bg-accent animate-pulse-ring" />
                      <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
                    </>
                  ) : (
                    <span className="h-2.5 w-2.5 rounded-full border border-muted-2 bg-background" />
                  )}
                </span>
                <div>
                  <time
                    className={`block max-w-[12.5rem] font-mono text-[length:var(--text-xs)] uppercase tracking-[0.08em] ${
                      role.current ? "text-accent" : "text-muted"
                    }`}
                  >
                    {role.period}
                  </time>
                  {role.current ? (
                    <span className="mt-2 block font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-accent">
                      Current
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="md:border-l md:border-border md:pl-12">
                <h3 className="font-display text-xl font-medium tracking-[var(--tracking-tight)] text-foreground">
                  {role.role}
                </h3>
                <p className="mt-1 font-mono text-sm text-muted">{role.company}</p>
                <ul className="mt-5 max-w-2xl space-y-2.5">
                  {role.achievements.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2 before:bg-border-strong"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
