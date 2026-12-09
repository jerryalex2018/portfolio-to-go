export default function Home() {
  return (
    <div className="mx-auto max-w-xl space-y-4 p-8">
      <h1 className="text-3xl font-bold">Portfolio</h1>
      <p className="text-muted">Muted text on the background.</p>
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
