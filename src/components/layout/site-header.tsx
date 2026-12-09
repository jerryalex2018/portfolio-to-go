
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
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/95 shadow-sm shadow-black/[0.02] backdrop-blur-md">
      <Container className="flex h-14 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label="GigCode Africa Home"
          className="flex shrink-0 items-center transition-opacity duration-200 hover:opacity-80"
        >
          <Image
            src="/images/gigcodeafrica-logo.jpeg"
            alt="GigCode Africa"
            width={220}
            height={70}
            priority
            sizes="(max-width: 768px) 140px, 170px"
            className="h-8 w-auto max-w-[145px] object-contain sm:h-9 sm:max-w-[170px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <NavLinks />
        </nav>

        <div className="flex shrink-0 items-center gap-2">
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
