"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Eye, Flame, Star } from "lucide-react";
import type { Story } from "@/lib/stories";
import { BookCover } from "@/components/BookCover";

interface FeaturedCarouselProps {
  stories: Story[];
}

export function FeaturedCarousel({ stories }: FeaturedCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isGliding, setIsGliding] = useState(false);
  const [bounceX, setBounceX] = useState(0);

  const inertiaRafRef = useRef<number | null>(null);
  const bounceRef = useRef(0);

  const dragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
  });

  const stopInertia = useCallback(() => {
    if (inertiaRafRef.current !== null) {
      cancelAnimationFrame(inertiaRafRef.current);
      inertiaRafRef.current = null;
    }
    setIsGliding(false);
  }, []);

  const findNearestIndex = useCallback((track: HTMLDivElement): number => {
    const cards = Array.from(track.children) as HTMLElement[];
    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - track.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    return closestIdx;
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || stories.length === 0) return;
      stopInertia();

      const wrapped = ((index % stories.length) + stories.length) % stories.length;
      const cards = track.children;
      const target = cards[wrapped] as HTMLElement | undefined;
      if (!target) return;

      track.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(wrapped);
    },
    [stories.length, stopInertia]
  );

  // Sync activeIndex on scroll/swipe
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setActiveIndex(findNearestIndex(track));
        ticking = false;
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [findNearestIndex]);

  useEffect(() => {
    return () => stopInertia();
  }, [stopInertia]);

  // Auto-advance every 4 seconds unless paused, dragging, or gliding
  useEffect(() => {
    if (paused || isDragging || isGliding || stories.length <= 1) return;
    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 12;
      if (atEnd) {
        scrollToIndex(0);
      } else {
        scrollToIndex(activeIndex + 1);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [paused, isDragging, isGliding, activeIndex, stories.length, scrollToIndex]);

  // Global window mousemove & mouseup while dragging so moving outside the box keeps stretching
  useEffect(() => {
    if (!isDragging) return;

    const onWindowMouseMove = (e: MouseEvent) => {
      const track = trackRef.current;
      if (!track || !dragRef.current.active) return;

      const now = performance.now();
      const dt = Math.max(1, now - dragRef.current.lastTime);
      const dx = e.clientX - dragRef.current.lastX;
      const instantVelocity = dx / dt;

      dragRef.current.velocity =
        dragRef.current.velocity * 0.65 + instantVelocity * 0.35;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastTime = now;

      const walk = e.clientX - dragRef.current.startX;
      if (Math.abs(walk) > 6) {
        dragRef.current.moved = true;
      }

      const desiredScroll = dragRef.current.scrollLeft - walk;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

      if (desiredScroll < 0) {
        track.scrollLeft = 0;
        const over = -desiredScroll;
        const stretch = 220 * (1 - Math.exp(-over / 320));
        bounceRef.current = stretch;
        setBounceX(stretch);
      } else if (desiredScroll > maxScroll) {
        track.scrollLeft = maxScroll;
        const over = desiredScroll - maxScroll;
        const stretch = -220 * (1 - Math.exp(-over / 320));
        bounceRef.current = stretch;
        setBounceX(stretch);
      } else {
        bounceRef.current = 0;
        setBounceX(0);
        track.scrollLeft = desiredScroll;
      }
    };

    const onWindowMouseUp = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      setIsDragging(false);

      const track = trackRef.current;
      if (!track) {
        bounceRef.current = 0;
        setBounceX(0);
        return;
      }

      const elapsedSinceMove = performance.now() - dragRef.current.lastTime;
      let v = elapsedSinceMove > 80 ? 0 : dragRef.current.velocity;
      let currentBounce = bounceRef.current;

      // If user stretched past the edge and released, spring back smoothly
      if (currentBounce !== 0 && Math.abs(v) < 0.2) {
        bounceRef.current = 0;
        setBounceX(0);
        return;
      }

      // Momentum inertia glide
      if (Math.abs(v) > 0.12) {
        setIsGliding(true);
        let lastFrame = performance.now();

        const step = (now: number) => {
          const dt = Math.min(32, Math.max(1, now - lastFrame));
          lastFrame = now;

          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
          const nextScroll = track.scrollLeft - v * dt;

          if (nextScroll < 0) {
            track.scrollLeft = 0;
            currentBounce = Math.min(
              150,
              currentBounce + Math.abs(v * dt) * 0.5
            );
            bounceRef.current = currentBounce;
            setBounceX(currentBounce);
            v *= Math.pow(0.84, dt / 16);
          } else if (nextScroll > maxScroll) {
            track.scrollLeft = maxScroll;
            currentBounce = -Math.min(
              150,
              Math.abs(currentBounce) + Math.abs(v * dt) * 0.5
            );
            bounceRef.current = currentBounce;
            setBounceX(currentBounce);
            v *= Math.pow(0.84, dt / 16);
          } else {
            if (currentBounce !== 0) {
              currentBounce = 0;
              bounceRef.current = 0;
              setBounceX(0);
            }
            track.scrollLeft = nextScroll;
            v *= Math.pow(0.945, dt / 16);
          }

          if (Math.abs(v) > 0.04) {
            inertiaRafRef.current = requestAnimationFrame(step);
          } else {
            inertiaRafRef.current = null;
            setIsGliding(false);
            if (currentBounce !== 0) {
              bounceRef.current = 0;
              setBounceX(0);
            } else {
              scrollToIndex(findNearestIndex(track));
            }
          }
        };

        inertiaRafRef.current = requestAnimationFrame(step);
      } else {
        bounceRef.current = 0;
        setBounceX(0);
        if (dragRef.current.moved) {
          scrollToIndex(findNearestIndex(track));
        }
      }
    };

    window.addEventListener("mousemove", onWindowMouseMove);
    window.addEventListener("mouseup", onWindowMouseUp);
    return () => {
      window.removeEventListener("mousemove", onWindowMouseMove);
      window.removeEventListener("mouseup", onWindowMouseUp);
    };
  }, [isDragging, findNearestIndex, scrollToIndex]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    stopInertia();
    const now = performance.now();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      lastX: e.clientX,
      lastTime: now,
      velocity: 0,
      moved: false,
    };
    bounceRef.current = 0;
    setIsDragging(true);
    setBounceX(0);
  };

  return (
    <section
      aria-labelledby="featured-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => {
        setPaused(true);
        stopInertia();
      }}
      onTouchEnd={() => setPaused(false)}
      className="space-y-3 overflow-hidden"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-warm)] pb-3">
        <h2
          id="featured-heading"
          className="font-sans font-bold text-xl sm:text-2xl text-[var(--text-main)]"
        >
          Truyện đề cử
        </h2>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Slide trước"
              className="w-8 h-8 rounded border border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Slide tiếp theo"
              className="w-8 h-8 rounded border border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <Link
            href="/bang-xep-hang"
            className="text-sm font-medium text-[var(--accent-text)] hover:underline ml-1"
          >
            Xem tất cả →
          </Link>
        </div>
      </div>

      {/* Swipeable / Momentum-gliding Track */}
      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onDragStart={(e) => e.preventDefault()}
        style={{
          transform: `translate3d(${bounceX}px, 0, 0)`,
        }}
        className={`flex gap-4 overflow-x-auto select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1 ${
          isDragging || isGliding
            ? "transition-none"
            : "snap-x snap-mandatory transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        }`}
      >
        {stories.map((story) => (
          <Link
            key={story.slug}
            href={`/truyen/${story.slug}`}
            draggable={false}
            onClick={(e) => {
              if (dragRef.current.moved) {
                e.preventDefault();
                dragRef.current.moved = false;
              }
            }}
            className={`group relative w-[64%] sm:w-[40%] md:w-[29%] lg:w-[22.5%] xl:w-[19%] shrink-0 rounded-sm border border-[var(--border-warm)] bg-[var(--bg-surface)] overflow-hidden hover:border-[var(--accent)]/60 transition-colors ${
              isDragging || isGliding ? "" : "snap-start"
            }`}
          >
            {/* Full-card cover image */}
            <div className="relative w-full">
              <BookCover story={story} size="fill" />

              {/* Top badges */}
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none">
                <span className="badge-sheen inline-flex items-center gap-1 px-2.5 py-1 rounded bg-gradient-to-r from-[#c84b31] to-[#e06246] text-white text-xs font-bold tracking-wide shadow-md transition-transform duration-200 group-hover:scale-105">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  Đề cử
                </span>
              </div>

              <span className="absolute top-2.5 right-2.5 px-2 py-1 rounded bg-black/75 backdrop-blur-[2px] text-amber-400 text-xs font-bold inline-flex items-center gap-1 shadow-sm pointer-events-none">
                <Star className="w-3.5 h-3.5 fill-current" />
                {story.rating.toFixed(1)}
              </span>

              {/* Bottom title & info overlay */}
              <div className="absolute inset-x-0 bottom-0 p-3.5 pt-14 bg-gradient-to-t from-black/95 via-black/65 to-transparent text-white pointer-events-none">
                <h3 className="font-sans font-bold text-base leading-snug line-clamp-2 group-hover:text-amber-300 transition-colors">
                  {story.title}
                </h3>
                <p className="text-xs text-white/80 mt-1 truncate">
                  {story.genre} · {story.origin}
                </p>
                <div className="flex items-center justify-between text-xs text-white/85 mt-1.5">
                  <span>Chương {story.chapters.length}</span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {story.views}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Slide Dots */}
      <div className="flex items-center justify-center gap-1.5 pt-1">
        {stories.map((story, idx) => (
          <button
            key={story.slug}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`Đến truyện ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              activeIndex === idx
                ? "w-6 bg-[var(--accent)]"
                : "w-1.5 bg-[var(--border-warm)] hover:bg-[var(--text-muted)]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
