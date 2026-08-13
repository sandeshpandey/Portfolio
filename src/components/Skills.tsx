"use client";

import { skillGroups } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section border-t border-border">
      <div className="site-container">
        <Reveal>
          <SectionHeading index="03" label="Skills" title="Tools I work with" />
        </Reveal>

        <div className="mt-14 grid border-t border-border sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.05}>
              <div
                className={`border-border py-8 sm:px-8 sm:py-10 ${
                  index % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"
                } ${index < 2 ? "border-b" : ""} ${index === 2 ? "max-sm:border-b" : ""}`}
              >
                <h3 className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted-2">
                  {group.category}
                </h3>
                <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-foreground">
                  {group.skills.join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
