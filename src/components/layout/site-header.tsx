import Link from "next/link";
import { Container } from "./container";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { ctaLink } from "@/lib/nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-lg font-semibold"
        >
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-lg bg-accent font-mono text-sm font-bold text-accent-fg"
          >
            {"</>"}
          </span>
          <span>
            {siteConfig.name}
            <span className="text-accent-text">.</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink href={ctaLink.href} className="hidden md:inline-flex">
            {ctaLink.label}
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
