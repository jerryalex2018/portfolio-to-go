
import Image from "next/image";
import Link from "next/link";
import { Container } from "./container";
import { siteConfig } from "@/lib/site";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const phoneHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;

  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/images/gigcodeafrica-logo.jpeg"
                alt="GigCodeAfrica"
                width={34}
                height={34}
                className="rounded-md object-contain"
              />
              <span className="font-display font-semibold text-fg">
                {siteConfig.name}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-muted">
              Building meaningful digital solutions through technology and innovation.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-fg">Explore</h3>
            <ul className="space-y-3 text-sm text-muted">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Products", "/products"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-accent-text">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-fg">Contact</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li><a href="mailto:gigcodeafrica01@gmail.com" className="hover:text-accent-text">gigcodeafrica01@gmail.com</a></li>
              <li><a href={phoneHref} className="hover:text-accent-text">{siteConfig.phone}</a></li>
              <li className="text-muted">{siteConfig.location}</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-fg">Founder</h3>
            <a href="mailto:ianteka01@gmail.com" className="text-sm text-muted transition hover:text-accent-text">
              ianteka01@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© <CopyrightYear /> {siteConfig.name}. All rights reserved.</p>
          <p>Built in {siteConfig.location}.</p>
        </div>
      </Container>
    </footer>
  );
}
