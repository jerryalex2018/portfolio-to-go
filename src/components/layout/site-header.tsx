
import Image from "next/image";
import Link from "next/link";
import { Container } from "./container";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { ButtonLink } from "@/components/ui/button";
import { ctaLink } from "@/lib/nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">

        {/* GigCode Africa Logo */}
        <Link
          href="/"
          aria-label="GigCode Africa Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/gigcodeafrica-logo.jpeg"
            alt="GigCode Africa"
            width={320}
            height={101}
            priority
            sizes="(max-width: 768px) 160px, 220px"
            className="h-10 w-auto max-w-[180px] object-contain sm:h-12 sm:max-w-[220px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks />
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <ButtonLink
            href={ctaLink.href}
            className="hidden md:inline-flex"
          >
            {ctaLink.label}
          </ButtonLink>

          <MobileMenu />
        </div>

      </Container>
    </header>
  );
}
