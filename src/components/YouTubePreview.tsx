"use client";
import React, { useEffect, useRef, useState } from "react";

/** True while the element is on screen; never true under reduced motion. */
export function useInView<T extends Element>(rootMargin = "100px 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin,
      threshold: 0.15,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

/**
 * A muted, looping YouTube preview laid over a still. It loads only while
 * `active`, fades in once it has had time to start (so YouTube's title
 * overlay is never seen), and lets clicks through to the control beneath.
 * Sized to cover its frame whatever the frame's shape; `vertical` for Shorts.
 */
export function YouTubePreview({
  id,
  active,
  vertical = false,
}: {
  id: string;
  active: boolean;
  vertical?: boolean;
}) {
  const [ready, setReady] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!active) setReady(false);
    return () => window.clearTimeout(timer.current);
  }, [active]);

  if (!active) return null;

  // 16:9 or 9:16 video scaled to cover a container of any shape.
  const cover = vertical
    ? { width: "max(100cqw, 56.25cqh)", height: "max(100cqh, 177.78cqw)" }
    : { width: "max(100cqw, 177.78cqh)", height: "max(100cqh, 56.25cqw)" };

  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1`}
      title=""
      aria-hidden="true"
      tabIndex={-1}
      allow="autoplay; encrypted-media"
      onLoad={() => {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setReady(true), 2500);
      }}
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-700 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
      style={cover}
    />
  );
}
