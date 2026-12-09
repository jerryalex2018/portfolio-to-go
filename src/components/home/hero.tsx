import Image from "next/image";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Hero() {
  const { photo } = siteConfig;

  return (
    <section aria-labelledby="hero-heading" className="border-b border-border">
      <Container className="grid items-center gap-14 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
        <div>
          <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-widest text-accent-text">
            <span aria-hidden className="size-2 rounded-full bg-accent-text" />
            {siteConfig.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {siteConfig.name}
            <span className="text-accent-text">.</span>
          </h1>

          <p className="mt-5 font-display text-2xl font-semibold sm:text-3xl">
            {siteConfig.tagline.lead}{" "}
            <span className="text-accent-text">
              {siteConfig.tagline.highlight}
            </span>
          </p>

          <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products" size="lg">
              Explore products
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Let&apos;s talk
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-accent-text" aria-hidden />
              {siteConfig.location}
            </li>
            <li className="flex items-center gap-2">
              <GraduationCap className="size-4 text-accent-text" aria-hidden />
              {siteConfig.education}
            </li>
          </ul>
        </div>

        <div className="relative w-fit lg:justify-self-center">
          <div className="relative size-60 overflow-hidden rounded-full ring-2 ring-accent-text ring-offset-8 ring-offset-bg sm:size-72 lg:size-80">
            {photo ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 240px"
                className="object-cover"
              />
            ) : (
              <div
                aria-hidden
                className="grid size-full place-items-center bg-surface font-display text-6xl font-bold text-accent-text"
              >
                {initials(siteConfig.name)}
              </div>
            )}
          </div>

          <div className="absolute -bottom-3 -right-4 flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-sm sm:-right-8">
            <span
              aria-hidden
              className="grid size-9 place-items-center rounded-lg bg-accent font-mono text-sm font-bold text-accent-fg"
            >
              {"</>"}
            </span>
            <div className="text-sm leading-tight">
              <p className="font-display font-semibold">{siteConfig.brand}</p>
              <p className="text-muted">{siteConfig.founderTitle}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
