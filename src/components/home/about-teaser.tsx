
import Image from "next/image";
import {
  ArrowRight,
  Lightbulb,
  Mail,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export function AboutTeaser() {
  return (
    <section
      aria-label="About GigCodeAfrica"
      className="relative isolate overflow-hidden border-b border-border bg-bg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 -z-10 size-80 rounded-full bg-accent/10 blur-[110px]"
      />

      <Container className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Company introduction */}
        <div>
          <SectionHeading
            index="02"
            eyebrow="Who we are"
            title="Technology with"
            highlight="purpose."
          />

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            {siteConfig.bio}
          </p>

          <div className="mt-9">
            <ButtonLink href="/about" variant="outline" size="lg">
              Discover our story
              <ArrowRight className="ml-2 size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>

        {/* Company identity card */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rotate-2 rounded-[2rem] border border-accent-text/20"
          />

          <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-surface p-7 shadow-xl sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-border bg-white shadow-sm sm:size-24">
                <Image
                  src="/images/gigcodeafrica-logo.jpeg"
                  alt="GigCodeAfrica company logo"
                  fill
                  sizes="96px"
                  className="object-contain p-2"
                />
              </div>

              <span className="rounded-full border border-accent-text/20 bg-accent/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-text">
                Built with purpose
              </span>
            </div>

            <h3 className="mt-8 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {siteConfig.brand}
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-7 text-muted sm:text-base">
              Building digital experiences, practical software and technology
              solutions that help businesses and communities move forward.
            </p>

            <div className="my-7 h-px bg-border" />

            {/* Company values */}
            <div className="grid grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <Lightbulb
                  className="mt-0.5 size-5 shrink-0 text-accent-text"
                  aria-hidden
                />
                <div>
                  <p className="text-sm font-semibold">Ideas</p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Turning concepts into solutions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles
                  className="mt-0.5 size-5 shrink-0 text-accent-text"
                  aria-hidden
                />
                <div>
                  <p className="text-sm font-semibold">Impact</p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Creating meaningful digital value.
                  </p>
                </div>
              </div>
            </div>

            <div className="my-7 h-px bg-border" />

            {/* Contact emails */}
            <div className="space-y-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Get in touch
              </p>

              <a
                href="mailto:gigcodeafrica01@gmail.com"
                className="group flex items-center gap-3 text-sm transition-colors hover:text-accent-text"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text">
                  <Mail className="size-4" aria-hidden />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs text-muted">
                    Company enquiries
                  </span>
                  <span className="break-all font-medium">
                    gigcodeafrica01@gmail.com
                  </span>
                </span>
              </a>

              <a
                href="mailto:ianteka01@gmail.com"
                className="group flex items-center gap-3 text-sm transition-colors hover:text-accent-text"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text">
                  <Mail className="size-4" aria-hidden />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs text-muted">
                    Founder — {siteConfig.name}
                  </span>
                  <span className="break-all font-medium">
                    ianteka01@gmail.com
                  </span>
                </span>
              </a>
            </div>

            <p className="mt-7 border-t border-border pt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Founded and led by {siteConfig.name}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
