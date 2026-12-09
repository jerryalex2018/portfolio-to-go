"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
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

function StoryCard({ story }: { story: Story }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7">
      <Quote className="size-7 text-accent-text" aria-hidden />
      <blockquote className="mt-4 flex-1 text-base leading-7 text-fg">
        <p>&ldquo;{story.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-border pt-5">
        <div className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-accent font-mono text-sm font-bold text-accent-fg">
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
        <div>
          <p className="font-display font-semibold">{story.name}</p>
          <p className="text-sm text-muted">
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

  function updateButtons() {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }

  useEffect(() => {
    updateButtons();
    window.addEventListener("resize", updateButtons);
    return () => window.removeEventListener("resize", updateButtons);
  }, [stories.length]);

  function scrollByCard(direction: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card
      ? card.getBoundingClientRect().width + 16
      : el.clientWidth;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  if (stories.length === 0) return null;

  return (
    <section aria-labelledby="stories-heading" className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
              User stories
            </p>
            <h2
              id="stories-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            >
              What people say about our work
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous stories"
              className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-surface disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next stories"
              className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-surface disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={updateButtons}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
        >
          {stories.map((story) => (
            <li
              key={`${story.name}-${story.organisation}`}
              className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
            >
              <StoryCard story={story} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
