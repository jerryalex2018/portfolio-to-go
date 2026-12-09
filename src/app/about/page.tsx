
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Check,
  Code2,
  Database,
  Globe2,
  HeartHandshake,
  Lightbulb,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "About GigCodeAfrica",
  description:
    "Meet Ian Teka and learn about GigCodeAfrica, its software solutions, services, mission and approach to building practical digital products.",
  alternates: { canonical: "/about" },
};

const services = [
  {
    number: "01",
    title: "Websites & digital experiences",
    description:
      "Basic, business, portfolio, blog, corporate and landing-page websites designed to present organisations clearly and help people take action.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Point of Sale (POS)",
    description:
      "Sales and business workflows that help shops and service businesses record transactions, manage products and follow day-to-day activity.",
    icon: MonitorSmartphone,
  },
  {
    number: "03",
    title: "Bulk SMS platform",
    description:
      "Communication tools for sending updates, notices and customer messages to groups of recipients.",
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Loans management",
    description:
      "Digital workflows for recording loan applications, tracking repayments and organising lending operations.",
    icon: Database,
  },
  {
    number: "05",
    title: "Agriculture management",
    description:
      "Management software designed around agricultural activities, records and operational coordination.",
    icon: Workflow,
  },
  {
    number: "06",
    title: "Property & rental management",
    description:
      "Tools for organising property information, rental records, tenant activity and related management tasks.",
    icon: Building2,
  },
  {
    number: "07",
    title: "Nauli transport management",
    description:
      "A transport-management solution focused on organising transport operations and related records.",
    icon: Workflow,
  },
  {
    number: "08",
    title: "Spa management",
    description:
      "A digital management solution for spa operations, service coordination and business records.",
    icon: Sparkles,
  },
  {
    number: "09",
    title: "Hotel management",
    description:
      "Software to support hotel administration and bring important operational activities into one organised workflow.",
    icon: Building2,
  },
  {
    number: "10",
    title: "Garbage management",
    description:
      "A platform concept for coordinating waste-management activities, reporting and service operations.",
    icon: Workflow,
  },
  {
    number: "11",
    title: "E-commerce platforms",
    description:
      "Online shopping experiences that help businesses display products, receive orders and serve customers digitally.",
    icon: MonitorSmartphone,
  },
  {
    number: "12",
    title: "School billing system",
    description:
      "School-focused billing and payment-record workflows that support clearer financial administration.",
    icon: Database,
  },
  {
    number: "13",
    title: "Awarding platform",
    description:
      "A platform for organising award-related processes, recognition activities and supporting records.",
    icon: ShieldCheck,
  },
  {
    number: "14",
    title: "Field Force Management — Trak",
    description:
      "A field-team management solution designed to support coordination, activity tracking and visibility beyond the office.",
    icon: Users,
  },
  {
    number: "15",
    title: "Community Management — NextDoor",
    description:
      "A community-focused platform concept for bringing people, communication and shared activities closer together.",
    icon: HeartHandshake,
  },
];

const principles = [
  {
    title: "Understand the real problem",
    description:
      "Start with the people, process and challenge behind the request before deciding what to build.",
    icon: Lightbulb,
  },
  {
    title: "Build for practical use",
    description:
      "Prioritise clear workflows, useful features and interfaces people can understand and use confidently.",
    icon: Code2,
  },
  {
    title: "Keep improving",
    description:
      "Treat feedback, testing and iteration as part of making a product more useful over time.",
    icon: Rocket,
  },
];

const process = [
  ["01", "Discover", "Understand the organisation, users, goals and requirements."],
  ["02", "Plan", "Define the scope, user journeys, features and delivery priorities."],
  ["03", "Design & build", "Create the experience and implement the agreed solution."],
  ["04", "Test & refine", "Check the key workflows, resolve issues and improve usability."],
  ["05", "Launch & support", "Prepare the product for use and identify the next improvements."],
];

const whatsappUrl =
  "https://wa.me/254799220321?text=Hello%20GigCodeAfrica%2C%20I%27d%20like%20to%20make%20an%20enquiry.";

function SectionIntro({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
        {index} / {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 leading-7 text-muted">{description}</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div>
      {/* Intro */}
      <section className="relative overflow-hidden border-b border-border">
        <Container className="py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
                <span className="size-2 rounded-full bg-accent-text" />
                About GigCodeAfrica
              </p>

              <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Technology should make work{" "}
                <span className="text-accent-text">simpler.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                GigCodeAfrica is a software and digital solutions initiative
                founded by Ian Teka. Its work centres on building websites,
                platforms and management systems that help businesses,
                institutions and communities organise everyday activities and
                serve people more effectively.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
                >
                  Explore our products <ArrowRight className="size-4" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-surface"
                >
                  Talk to our team <MessageCircle className="size-4" />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <Code2 className="size-4 text-accent-text" />
                  Software & web solutions
                </span>
                <span className="flex items-center gap-2">
                  <Users className="size-4 text-accent-text" />
                  Business & community focused
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] border border-border" />

              <div className="relative overflow-hidden rounded-[1.6rem] border border-border bg-surface p-3 shadow-sm">
                <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.2rem] bg-bg">
                  <Image
                    src="/images/ian-teka-founder.jpeg"
                    alt="Ian Teka, founder of GigCodeAfrica"
                    fill
                    priority
                    sizes="(min-width: 1024px) 420px, 90vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4">
                  <div>
                    <p className="font-display text-lg font-bold">Ian Teka</p>
                    <p className="mt-1 text-sm text-muted">
                      Founder · GigCodeAfrica
                    </p>
                  </div>

                  <span className="rounded-full bg-accent px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-fg">
                    Founder
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-sm sm:flex">
                <span className="grid size-9 place-items-center rounded-lg bg-accent text-accent-fg">
                  <Code2 className="size-5" />
                </span>
                <span className="text-xs font-semibold">
                  Building Africa&apos;s
                  <br />
                  digital future
                </span>
                <ArrowDownRight className="size-4 text-accent-text" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Company story */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionIntro
              index="01"
              eyebrow="Our story"
              title="A practical approach to digital progress."
              description="The idea behind GigCodeAfrica is straightforward: use technology to address real needs, not simply to add complexity."
            />

            <div className="space-y-5 text-base leading-8 text-muted">
              <p>
                Organisations often depend on disconnected processes to
                manage sales, communication, records, teams and service
                delivery. GigCodeAfrica focuses on bringing these activities
                into more organised digital experiences through websites, web
                platforms and management systems.
              </p>

              <p>
                The work spans different settings—from retail and hospitality
                to education, transport, property and community coordination.
                Each setting has its own needs, so the goal is to shape
                solutions around the people who will use them and the work
                they need to get done.
              </p>

              <p>
                The company&apos;s direction is represented by a growing
                ecosystem of digital products and services. The product
                catalogue is the place to explore the solutions currently
                presented on this website.
              </p>

              {/* Organisation logo */}
              <div className="group rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent-text/40 sm:p-8">
                <div className="flex min-h-20 items-center">
                  <Image
                    src="/images/gigcodeafrica-logo.jpeg"
                    alt="GigCodeAfrica organisation logo"
                    width={420}
                    height={108}
                    className="h-auto w-64 max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <p className="mt-4 max-w-xl font-display text-xl font-semibold leading-snug text-fg sm:text-2xl">
                  Building Africa&apos;s Digital Future.
                </p>

                <p className="mt-2 text-sm leading-6 text-muted">
                  A commitment to useful software, thoughtful
                  problem-solving and digital opportunity.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission, vision and values */}
      <section className="border-y border-border bg-surface py-16 sm:py-20">
        <Container>
          <SectionIntro
            index="02"
            eyebrow="What guides us"
            title="Purpose behind every product."
            description="These statements express the direction and working principles that shape the GigCodeAfrica story."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Our mission",
                title: "Make digital tools useful and accessible.",
                body: "To develop practical digital solutions that help businesses, institutions and communities improve the way they manage work and connect with people.",
              },
              {
                label: "Our vision",
                title: "A more digitally enabled Africa.",
                body: "To contribute to an African technology landscape where locally relevant ideas can become useful products, services and opportunities.",
              },
              {
                label: "Our values",
                title: "Clarity, usefulness and collaboration.",
                body: "Listen carefully, communicate honestly, build thoughtfully and keep learning from the people and organisations using the solutions.",
              },
            ].map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-border bg-bg p-6 sm:p-7"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
                  {item.label}
                </p>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Founder */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-3 rounded-[2rem] border border-border" />
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.6rem] bg-surface">
                <Image
                  src="/images/ian-teka-founder.jpeg"
                  alt="Ian Teka"
                  fill
                  sizes="(min-width: 1024px) 360px, 90vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
                03 / Meet the founder
              </p>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ian Teka
              </h2>

              <p className="mt-2 font-medium text-muted">
                Software Developer · Founder, GigCodeAfrica
              </p>

              <div className="mt-6 space-y-4 text-base leading-8 text-muted">
                <p>
                  Ian Teka is a software developer associated with Machakos
                  University and the founder of GigCodeAfrica. He leads the
                  initiative&apos;s direction around creating digital
                  products and software solutions for practical, everyday
                  needs.
                </p>

                <p>
                  Through GigCodeAfrica, the focus is on connecting software
                  development with real organisational challenges—whether
                  that means presenting a business online, coordinating
                  operations, managing information or improving communication.
                </p>

                <p>
                  The founder&apos;s role is also about building a
                  collaborative environment where developers can contribute
                  their skills, learn through shared work and help shape
                  future products.
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent-text hover:underline"
              >
                Connect with GigCodeAfrica <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="border-y border-border bg-surface py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              index="04"
              eyebrow="What we offer"
              title="Digital solutions for different sectors."
              description="The services below are drawn from the GigCodeAfrica information supplied for this project. Explore the product catalogue for the products currently listed on the website."
            />

            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent-text hover:underline"
            >
              Browse products <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group rounded-2xl border border-border bg-bg p-5 transition-transform hover:-translate-y-1 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      {service.number}
                    </span>
                    <span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-fg">
                      <Icon className="size-5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-5 text-xs leading-6 text-muted">
            The supplied brief refers to a 16-product ecosystem. The flyer
            provided names 15 service and solution categories; this page lists
            those 15 without inventing an additional product name.
          </p>
        </Container>
      </section>

      {/* Principles */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionIntro
            index="05"
            eyebrow="How we think"
            title="Good software starts with understanding."
            description="A useful digital product is more than a collection of screens. It should make a task clearer, support the people doing it and fit the context in which it will be used."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="border-t-2 border-accent-text pt-6"
                >
                  <Icon className="size-6 text-accent-text" />
                  <h3 className="mt-4 font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-surface py-16 sm:py-20">
        <Container>
          <SectionIntro
            index="06"
            eyebrow="Our approach"
            title="From an idea to a working solution."
            description="A clear development process helps keep expectations, priorities and communication aligned throughout a project."
          />

          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {process.map(([number, title, description]) => (
              <li
                key={number}
                className="rounded-2xl border border-border bg-bg p-5"
              >
                <span className="font-mono text-xs font-semibold text-accent-text">
                  STEP {number}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Join the team */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-surface">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
                  07 / Grow with us
                </p>

                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Build more than software. Build with a team.
                </h2>

                <p className="mt-4 leading-7 text-muted">
                  GigCodeAfrica is interested in connecting with people who
                  enjoy solving problems, building useful products and
                  learning through collaboration. If you work in software
                  development, design, product thinking, testing or digital
                  communication, start a conversation with the team.
                </p>

                <ul className="mt-5 grid gap-2 text-sm text-muted sm:grid-cols-2">
                  {[
                    "Share ideas and solve problems",
                    "Contribute to real product work",
                    "Learn through collaboration",
                    "Help shape future digital solutions",
                  ].map((value) => (
                    <li key={value} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent-text" />
                      {value}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://wa.me/254799220321?text=Hello%20GigCodeAfrica%2C%20I%27m%20interested%20in%20joining%20the%20team."
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
              >
                Express your interest <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-border bg-bg py-14 sm:py-16">
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
              Have a challenge to solve?
            </p>

            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Let&apos;s talk about what you want to build.
            </h2>

            <p className="mt-2 text-sm text-muted">
              Reach GigCodeAfrica directly and tell us about your idea or
              project.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
          >
            Contact us on WhatsApp <MessageCircle className="size-4" />
          </a>
        </Container>
      </section>
    </div>
  );
}
