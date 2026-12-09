export default function Home() {
  return (
    <div className="mx-auto max-w-xl space-y-4 p-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent-text">
        01 · Font preview
      </p>
      <h1 className="font-display text-4xl font-bold">Portfolio</h1>
      <p className="text-muted">Body text in Inter, muted.</p>
      <div className="rounded-xl border border-border bg-surface p-4">
        A surface card with a border.
      </div>
      <button className="rounded-lg bg-accent px-4 py-2 font-semibold text-accent-fg">
        Lime button
      </button>
      <p>
        <a href="#" className="text-accent-text underline">
          Accent link
        </a>
      </p>
    </div>
  );
}
