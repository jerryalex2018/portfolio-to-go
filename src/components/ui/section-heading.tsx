import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  index?: string;
  title: string;
  highlight?: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  index,
  title,
  highlight,
  description,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-widest text-accent-text">
        {index && (
          <span className="rounded border border-border bg-surface px-1.5 py-0.5">
            {index}
          </span>
        )}
        {eyebrow}
      </p>

      <Tag className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
        {highlight && <span className="text-accent-text"> {highlight}</span>}
      </Tag>

      {description && (
        <p className="mt-4 text-base text-muted sm:text-lg">{description}</p>
      )}
    </div>
  );
}
