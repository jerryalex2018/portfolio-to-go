import { cn } from "@/lib/cn";

const tones = {
  neutral: "border border-border bg-surface text-muted",
  accent: "bg-accent text-accent-fg",
};

type BadgeProps = React.ComponentProps<"span"> & {
  tone?: keyof typeof tones;
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
