export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
] as const;

export const ctaLink = { href: "/contact", label: "Let's talk" } as const;

/**
 * "/" matches exactly. Every other link also matches its children,
 * so /products/pos still highlights "Products".
 */
export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
