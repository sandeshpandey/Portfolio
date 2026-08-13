import { personal } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="site-container flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a
            href="#top"
            className="font-display text-sm tracking-tight text-foreground transition-colors duration-300 hover:text-accent"
          >
            {personal.name}
          </a>
          <p className="mt-2 font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-muted-2">
            © {year} · All rights reserved
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`mailto:${personal.email}`}
            className="text-sm text-muted transition-colors duration-300 hover:text-foreground link-underline"
          >
            {personal.email}
          </a>
          <div className="flex items-center gap-1">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center text-muted transition-colors duration-300 hover:text-foreground"
              aria-label="GitHub"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center text-muted transition-colors duration-300 hover:text-foreground"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
