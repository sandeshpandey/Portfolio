type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header>
      <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[var(--tracking-label)] text-accent">
        {index} — {label}
      </p>
      <h2 className="mt-3 font-display text-[length:var(--text-h2)] font-medium leading-[1.15] tracking-[var(--tracking-tight)] text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-[length:var(--text-body)] leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </header>
  );
}
