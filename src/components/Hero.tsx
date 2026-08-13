"use client";

import { motion } from "framer-motion";
import { personal, stats } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease, delay },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-grid" aria-hidden />
      <div className="pointer-events-none absolute inset-0 hero-wash" aria-hidden />

      <div className="site-container relative flex min-h-[calc(100svh-4rem)] flex-col justify-center pb-16 pt-20 sm:pt-24">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted"
        >
          {personal.location}
          <span className="mx-3 text-muted-2" aria-hidden>
            ·
          </span>
          {personal.title}
        </motion.p>

        <motion.h1
          custom={0.08}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-[14ch] font-display text-[length:var(--text-display)] font-medium leading-[0.95] tracking-[var(--tracking-display)] text-foreground"
        >
          {personal.name}
        </motion.h1>

        <motion.p
          custom={0.16}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-8 max-w-xl text-[length:var(--text-body)] leading-relaxed text-muted sm:text-lg"
        >
          {personal.summary}
        </motion.p>

        <motion.div
          custom={0.24}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a href="#work" className="btn-primary">
            View work
          </a>
          <a href="#contact" className="btn-secondary">
            Get in touch
          </a>
          <div className="ml-1 flex items-center gap-1">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center text-muted transition-colors duration-300 hover:text-foreground"
              aria-label="GitHub"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center text-muted transition-colors duration-300 hover:text-foreground"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.dl
          custom={0.34}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-16 grid grid-cols-2 border-t border-border sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-border py-6 max-sm:[&:nth-child(odd)]:border-r max-sm:[&:nth-child(odd)]:pr-6 max-sm:[&:nth-child(even)]:pl-6 max-sm:[&:nth-child(n+3)]:border-t sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
            >
              <dt className="font-mono text-2xl tracking-tight text-foreground sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm text-muted">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.a
          href="#work"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5, ease }}
          className="mt-14 hidden items-center gap-3 self-start text-muted transition-colors duration-300 hover:text-foreground sm:flex"
          aria-label="Scroll to work"
        >
          <span className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)]">
            Scroll
          </span>
          <span className="h-px w-10 bg-border-strong" aria-hidden />
        </motion.a>
      </div>
    </section>
  );
}
