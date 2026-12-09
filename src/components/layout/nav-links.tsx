"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { navLinks, isActive } from "@/lib/nav";

type NavLinksProps = {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function NavLinks({ variant = "desktop", onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul
      className={cn(
        variant === "desktop"
          ? "flex items-center gap-8"
          : "flex flex-col gap-1",
      )}
    >
      {navLinks.map(({ href, label }) => {
        const active = isActive(pathname, href);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "text-sm font-medium transition-colors",
                active ? "text-fg" : "text-muted hover:text-fg",
                variant === "desktop" &&
                  "relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent-text after:opacity-0",
                variant === "desktop" && active && "after:opacity-100",
                variant === "mobile" &&
                  "block rounded-lg px-3 py-3 text-base hover:bg-surface",
                variant === "mobile" && active && "bg-surface",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
