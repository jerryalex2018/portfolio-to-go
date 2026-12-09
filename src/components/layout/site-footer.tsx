import { Container } from "./container";
import { siteConfig } from "@/lib/site";

// Isolated so the rest of the footer stays fully static.
// "use cache" tells Next the current year is allowed to be cached.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const phoneHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-base font-semibold text-fg">
          {siteConfig.name}
          <span className="text-accent-text">.</span>
        </p>

        <p>
          © <CopyrightYear /> {siteConfig.name} · Built in {siteConfig.location}
        </p>

        <ul className="flex flex-col gap-1 sm:items-end">
          <li>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-accent-text hover:underline"
            >
              {siteConfig.email}
            </a>
          </li>
          <li>
            <a href={phoneHref} className="text-accent-text hover:underline">
              {siteConfig.phone}
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
