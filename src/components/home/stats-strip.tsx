import { Container } from "@/components/layout/container";

type Stat = { value: number; label: string };

export function StatsStrip({ items }: { items: Stat[] }) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Key figures"
      className="border-y border-border bg-surface"
    >
      <Container className="grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label}>
            <p className="font-display text-4xl font-bold text-fg sm:text-5xl">
              {item.value.toLocaleString("en-KE")}
              <span className="text-accent-text">+</span>
            </p>
            <p className="mt-2 text-sm text-muted">{item.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
