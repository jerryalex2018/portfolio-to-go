import { MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink, buttonStyles } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export function CtaBand() {
  const whatsappHref = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`;

  return (
    <section aria-label="Get in touch">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col gap-8 rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Build with us"
            title="Let’s build something"
            highlight="useful"
            description="Tell me what you do and what you’d like to build."
          />

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Get in touch
            </ButtonLink>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ variant: "outline", size: "lg" })}
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
