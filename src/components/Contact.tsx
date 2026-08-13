"use client";

import { personal } from "@/data/resume";
import { ArrowIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const secondaryLinks = [
  {
    label: "Phone",
    value: personal.phone,
    href: personal.phoneHref,
  },
  {
    label: "GitHub",
    value: `@${personal.githubHandle}`,
    href: personal.github,
  },
  {
    label: "LinkedIn",
    value: `/in/${personal.linkedinHandle}`,
    href: personal.linkedin,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section border-t border-border">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              index="05"
              label="Contact"
              title="Let's work together"
              description="Open to freelance projects, full-time roles, and collaborations. Reach out and I'll get back to you soon."
            />
            <a href={personal.resumePdf} download className="btn-secondary shrink-0">
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <a
            href={`mailto:${personal.email}`}
            className="group mt-14 flex items-end justify-between gap-6 border-y border-border py-8 sm:py-12"
          >
            <span className="min-w-0">
              <span className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted-2">
                Email
              </span>
              <span className="mt-3 block font-display text-[clamp(1.5rem,4.2vw,3.25rem)] font-medium leading-tight tracking-[var(--tracking-tight)] text-foreground link-underline">
                {personal.email}
              </span>
            </span>
            <span className="mb-1 hidden shrink-0 items-center gap-2 text-sm text-muted sm:inline-flex">
              Send a message
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="grid sm:grid-cols-3">
            {secondaryLinks.map((link, index) => {
              const isFirst = index === 0;
              const isLast = index === secondaryLinks.length - 1;

              return (
                <li
                  key={link.label}
                  className={`border-b border-border last:border-b-0 sm:border-b-0 ${
                    isLast ? "" : "sm:border-r sm:border-border"
                  }`}
                >
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`flex flex-col py-8 transition-colors duration-300 hover:text-accent ${
                      isFirst ? "sm:pr-10" : isLast ? "sm:pl-10" : "sm:px-10"
                    }`}
                  >
                    <span className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted-2">
                      {link.label}
                    </span>
                    <span className="mt-2 text-sm text-foreground">{link.value}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
