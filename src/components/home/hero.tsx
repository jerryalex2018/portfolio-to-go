
import Image from "next/image";
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-border bg-bg"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[550px] rounded-full bg-accent/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 -z-10 size-[450px] rounded-full bg-accent/5 blur-[110px]"
      />

      <Container className="grid items-center gap-16 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-28">

        {/* Hero content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-3 rounded-full border border-accent-text/20 bg-surface px-4 py-2 shadow-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-text opacity-40" />
              <span className="relative inline-flex size-2 rounded-full bg-accent-text" />
            </span>

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
              {siteConfig.eyebrow}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-8 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {siteConfig.name}
            <span className="text-accent-text">.</span>
          </h1>

          <p className="mt-6 max-w-2xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
            {siteConfig.tagline.lead}{" "}
            <span className="text-accent-text">
              {siteConfig.tagline.highlight}
            </span>
          </p>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            {siteConfig.description}
          </p>

          {/* Call to action */}
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/products" size="lg">
              Explore products
              <ArrowRight className="ml-2 size-4" aria-hidden />
            </ButtonLink>

            <ButtonLink href="/contact" variant="outline" size="lg">
              Let's talk
            </ButtonLink>
          </div>

          {/* Location and education */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-border pt-6 text-sm text-muted">
            <div className="flex items-center gap-2">
              <MapPin className="size-4 text-accent-text" aria-hidden />
              <span>{siteConfig.location}</span>
            </div>

            <div className="flex items-center gap-2">
              <GraduationCap
                className="size-4 text-accent-text"
                aria-hidden
              />
              <span>{siteConfig.education}</span>
            </div>
          </div>
        </div>

        {/* Founder profile */}
        <div className="relative mx-auto w-full max-w-[420px] lg:justify-self-end">

          {/* Outer decorative frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rotate-3 rounded-[2rem] border border-accent-text/20"
          />

          <div className="absolute -inset-3 rounded-[2rem] bg-accent/10 blur-2xl" />

          {/* Portrait */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-border bg-surface shadow-2xl">
            <Image
              src="/images/ian-teka-founder.jpeg"
              alt="Ian Teka, Founder of GigCodeAfrica"
              fill
              priority
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 90vw"
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
            />

            {/* Portrait overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
            />

            {/* Founder details */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                <Sparkles className="size-3.5 text-accent-text" />
                Meet the founder
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ian Teka
              </h2>

              <p className="mt-2 text-sm font-medium text-white/80 sm:text-base">
                Founder &amp; Software Developer
              </p>

              <div className="mt-5 h-px w-full bg-white/25" />

              <p className="mt-4 text-sm font-semibold tracking-wide text-white">
                {siteConfig.brand}
              </p>
            </div>
          </div>

          {/* GigCodeAfrica identity card */}
          <div className="absolute -bottom-7 -left-5 flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xl sm:-left-12 sm:p-5">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-white">
              <Image
                src="/images/gigcodeafrica-logo.jpeg"
                alt="GigCodeAfrica logo"
                fill
                sizes="56px"
                className="object-contain p-1.5"
              />
            </div>

            <div>
              <p className="font-display text-sm font-bold">
                {siteConfig.brand}
              </p>
              <p className="mt-1 text-xs text-muted">
                Building ideas. Creating impact.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
