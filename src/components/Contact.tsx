"use client";

import { personal } from "@/data/resume";
import { Reveal } from "./Reveal";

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
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-8 sm:p-10 md:p-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-medium tracking-wide text-accent">
                  Contact
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Let&apos;s work together
                </h2>
                <p className="mt-3 max-w-xl text-muted">
                  Open to freelance projects, full-time roles, and collaborations.
                  Reach out and I&apos;ll get back to you soon.
                </p>
              </div>
              <a
                href={personal.resumePdf}
                download
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
              >
                Download CV
              </a>
            </div>

            <a
              href={`mailto:${personal.email}`}
              className="mt-10 flex flex-col rounded-2xl border border-border bg-background p-6 transition-colors hover:border-accent sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <span className="text-xs font-medium uppercase tracking-wide text-muted">
                  Email
                </span>
                <p className="mt-1 text-lg font-medium text-foreground sm:text-xl">
                  {personal.email}
                </p>
              </div>
              <span className="mt-4 text-sm font-medium text-accent sm:mt-0">
                Send a message →
              </span>
            </a>

            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {secondaryLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex flex-col rounded-2xl border border-border bg-background p-5 transition-colors hover:border-foreground/20"
                  >
                    <span className="text-xs font-medium uppercase tracking-wide text-muted">
                      {link.label}
                    </span>
                    <span className="mt-2 text-sm font-medium text-foreground">
                      {link.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
