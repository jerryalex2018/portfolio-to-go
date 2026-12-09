
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { ButtonLink, buttonStyles } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export function CtaBand() {
  const phone = siteConfig.phone?.replace(/\D/g, "");
  const whatsappHref = phone ? `https://wa.me/${phone}` : null;

  return (
    <section
      aria-label="Start a project with GigCodeAfrica"
      className="relative isolate overflow-hidden border-b border-border"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 -z-10 size-80 rounded-full bg-accent/10 blur-[110px]"
      />

      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-accent-text/20 bg-surface shadow-xl">
          {/* Decorative background elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-accent/15 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-accent/10 blur-[100px]"
          />

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:p-14">
            {/* Main message */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-text/20 bg-accent/10 px-4 py-2">
                <Sparkles
                  className="size-3.5 text-accent-text"
                  aria-hidden
                />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                  Let's create something meaningful
                </span>
              </div>

              <SectionHeading
                index="03"
                eyebrow="Build with us"
                title="Have an idea?"
                highlight="Let's make it happen."
                description="Tell us about your business, your challenge or the solution you have in mind. Let's explore how technology can help you move forward."
              />

              <p className="mt-6 max-w-xl text-sm leading-7 text-muted">
                From websites and digital platforms to custom management
                systems, we're ready to help turn practical ideas into
                working solutions.
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[190px] lg:flex-col">
              <ButtonLink
                href="/contact"
                size="lg"
                className="w-full justify-center"
              >
                Start a conversation
                <ArrowRight className="ml-2 size-4" aria-hidden />
              </ButtonLink>

              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact GigCodeAfrica on WhatsApp (opens in a new tab)"
                  className={buttonStyles({
                    variant: "outline",
                    size: "lg",
                  })}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Chat on WhatsApp
                </a>
              ) : null}
            </div>
          </div>

          {/* Bottom brand strip */}
          <div className="relative flex flex-col gap-2 border-t border-border px-7 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
            <p className="font-display text-sm font-semibold">
              {siteConfig.brand}
            </p>

            <p className="text-xs text-muted">
              Building ideas. Creating impact.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
