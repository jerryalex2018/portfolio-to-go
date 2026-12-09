
import { Container } from "@/components/layout/container";

type Stat = {
  value: number;
  label: string;
};

export function StatsStrip({ items }: { items: Stat[] }) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="GigCodeAfrica key figures"
      className="relative isolate overflow-hidden border-y border-border bg-surface"
    >
      {/* Subtle background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 size-64 -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]"
      />

      <Container className="grid grid-cols-2 gap-x-6 gap-y-9 py-12 sm:gap-x-10 sm:py-14 md:grid-cols-4 md:gap-8">
        {items.map((item) => (
          <div
            key={item.label}
            className="group relative flex flex-col items-start"
          >
            <p className="font-display text-4xl font-bold tracking-tight text-fg transition-colors duration-300 group-hover:text-accent-text sm:text-5xl lg:text-6xl">
              {item.value.toLocaleString("en-KE")}
              {item.value >= 0 && (
                <span className="ml-0.5 text-accent-text">+</span>
              )}
            </p>

            <div className="mt-3 h-1 w-10 rounded-full bg-accent transition-all duration-300 group-hover:w-16" />

            <p className="mt-3 max-w-[180px] text-sm font-medium leading-6 text-muted sm:text-base">
              {item.label}
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}
