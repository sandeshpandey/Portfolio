"use client";

import { education, personal } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="section border-t border-border">
      <div className="site-container">
        <Reveal>
          <SectionHeading index="04" label="About" title="A bit more about me" />
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] md:gap-20">
          <Reveal>
            <div className="max-w-xl space-y-5 text-[length:var(--text-body)] leading-relaxed text-muted">
              <p>
                I&apos;m a frontend developer focused on React and React Native,
                building polished web and mobile experiences for startups and product
                teams. From healthcare and crypto to compliance platforms and
                custom apps, I care about clean UI, solid architecture, and shipping
                work that holds up in production.
              </p>
              <p>
                Known for problem-solving, effective teamwork, and a commitment to
                quality — whether collaborating with international teams or owning
                delivery end to end.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="border-t border-border pt-8">
              <div>
                <dt className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted-2">
                  Education
                </dt>
                <dd className="mt-3">
                  <p className="font-display text-lg tracking-tight text-foreground">
                    {education.degree}
                  </p>
                  <p className="mt-1 text-sm text-muted">{education.school}</p>
                  <p className="mt-1 font-mono text-sm text-muted-2">{education.year}</p>
                </dd>
              </div>
              <div className="mt-10">
                <dt className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted-2">
                  Languages
                </dt>
                <dd className="mt-3 text-sm text-muted">
                  {personal.spokenLanguages.join(" · ")}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
