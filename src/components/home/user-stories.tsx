
"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Quote,
  Sparkles,
  Lightbulb,
  Code2,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import type { Story } from "@/schemas/story";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function StoryCard({
  story,
}: {
  story: Story;
}) {
  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-text/30 hover:shadow-xl sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative flex items-center justify-between">
        <div className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent-text">
          <Quote className="size-5" aria-hidden />
        </div>

        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          Behind the journey
        </span>
      </div>

      <blockquote className="relative mt-7 flex-1 font-display text-base font-medium leading-8 text-fg sm:text-lg">
        <p>&ldquo;{story.quote}&rdquo;</p>
      </blockquote>

      <figcaption className="relative mt-8 flex items-center gap-4 border-t border-border pt-5">
        <div className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-accent font-mono text-sm font-bold text-accent-fg">
          {story.avatar ? (
            <Image
              src={story.avatar}
              alt={`Photo of ${story.name}`}
              fill
              sizes="48px"
              className="object-cover"
            />
          ) : (
            <span aria-hidden>{initials(story.name)}</span>
          )}
        </div>

        <div className="min-w-0">
          <p className="truncate font-display font-semibold text-fg">
            {story.name}
          </p>

          <p className="mt-1 truncate text-sm text-muted">
            {story.role}, {story.organisation}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export function UserStories({ stories }: { stories: Story[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateButtons = useCallback(() => {
    const element = trackRef.current;

    if (!element) return;

    const maxScroll = element.scrollWidth - element.clientWidth;

    setCanPrev(element.scrollLeft > 4);
    setCanNext(element.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const element = trackRef.current;

    if (!element) return;

    updateButtons();

    const resizeObserver = new ResizeObserver(updateButtons);

    resizeObserver.observe(element);

    element.addEventListener("scroll", updateButtons, {
      passive: true,
    });

    return () => {
      resizeObserver.disconnect();
      element.removeEventListener("scroll", updateButtons);
    };
  }, [stories.length, updateButtons]);

  const scrollByCard = (direction: 1 | -1) => {
    const element = trackRef.current;

    if (!element) return;

    const card = element.querySelector("li");

    const step = card
      ? card.getBoundingClientRect().width + 20
      : element.clientWidth;

    element.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  if (stories.length === 0) return null;

  return (
    <section
      aria-labelledby="stories-heading"
      className="relative isolate overflow-hidden border-b border-border py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 size-96 rounded-full bg-accent/10 blur-[120px]"
      />

      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="relative size-11 overflow-hidden rounded-xl border border-border bg-white">
                <Image
                  src="/images/gigcodeafrica-logo.jpeg"
                  alt="GigCodeAfrica logo"
                  fill
                  sizes="44px"
                  className="object-contain p-1"
                />
              </div>

              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
                Beyond the code
              </span>

              <Sparkles
                className="size-4 text-accent-text"
                aria-hidden
              />
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              The untold stories
            </p>

            <h2
              id="stories-heading"
              className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Every great solution has a{" "}
              <span className="text-accent-text">
                story behind it.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Behind every line of code are people, ideas, challenges and
              moments that shape what we create. Explore the experiences
              and voices behind the work at GigCodeAfrica.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="mr-2 hidden text-xs font-medium text-muted sm:block">
              Explore the stories
            </span>

            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous stories"
              className="grid size-12 place-items-center rounded-full border border-border bg-surface text-fg transition-all hover:border-accent-text/40 hover:bg-accent hover:text-accent-fg disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft className="size-5" aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next stories"
              className="grid size-12 place-items-center rounded-full border border-border bg-surface text-fg transition-all hover:border-accent-text/40 hover:bg-accent hover:text-accent-fg disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/70 p-4">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text">
              <Lightbulb className="size-5" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-semibold">Ideas</p>
              <p className="mt-1 text-xs text-muted">
                Where possibilities begin.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/70 p-4">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text">
              <Code2 className="size-5" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-semibold">Collaboration</p>
              <p className="mt-1 text-xs text-muted">
                People building together.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/70 p-4">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text">
              <Sparkles className="size-5" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-semibold">Impact</p>
              <p className="mt-1 text-xs text-muted">
                Turning ideas into solutions.
              </p>
            </div>
          </div>
        </div>

        <ul
          ref={trackRef}
          aria-label="Stories and experiences"
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {stories.map((story) => (
            <li
              key={`${story.name}-${story.organisation}`}
              className="w-[88%] min-w-0 shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <StoryCard story={story} />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-7 text-muted">
            The technology is only part of the journey. The people, teamwork
            and experiences behind it matter just as much.
          </p>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
            {stories.length} {stories.length === 1 ? "story" : "stories"} shared
          </p>
        </div>
      </Container>
    </section>
  );
}
