"use client";

import { education, personal } from "@/data/resume";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-accent">About</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            A bit more about me
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="text-base leading-relaxed text-muted">
              I&apos;m a frontend developer focused on React and React Native,
              building polished web and mobile experiences for startups and product
              teams. From healthcare and crypto to compliance platforms and
              custom apps, I care about clean UI, solid architecture, and shipping
              work that holds up in production.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Known for problem-solving, effective teamwork, and a commitment to
              quality — whether collaborating with international teams or owning
              delivery end to end.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                Education
              </h3>
              <p className="mt-3 font-medium text-foreground">
                {education.degree}
              </p>
              <p className="mt-1 text-sm text-muted">{education.school}</p>
              <p className="mt-1 text-sm text-muted">{education.year}</p>

              <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-muted">
                Languages
              </h3>
              <p className="mt-3 text-sm text-muted">
                {personal.spokenLanguages.join(" · ")}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
