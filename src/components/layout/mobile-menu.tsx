"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLinks } from "./nav-links";
import { ButtonLink } from "@/components/ui/button";
import { ctaLink } from "@/lib/nav";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-lg border border-border text-fg transition-colors hover:bg-surface"
      >
        {open ? (
          <X className="size-5" aria-hidden />
        ) : (
          <Menu className="size-5" aria-hidden />
        )}
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-border bg-bg px-5 pb-6 pt-3 shadow-lg"
        >
          <NavLinks variant="mobile" onNavigate={close} />
          <ButtonLink
            href={ctaLink.href}
            size="lg"
            onClick={close}
            className="mt-4 w-full"
          >
            {ctaLink.label}
          </ButtonLink>
        </nav>
      )}
    </div>
  );
}
