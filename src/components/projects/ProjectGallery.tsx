"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import type { Media, Row } from "../../data/projects";
import { YouTubePreview, useInView } from "../YouTubePreview";

/**
 * A project's pictures and films, laid out like a Behance project: each row
 * sets its pieces side by side at one shared height (every piece's width is
 * in proportion to its shape), with tight gutters. On phones the pieces stack.
 *
 * Videos sit in the grid like pictures. They play silently on loop while on
 * screen, with a sound toggle where the clip has a soundtrack. YouTube pieces
 * play a muted preview too, and pressing one plays it with sound.
 */
export function ProjectGallery({ rows, title }: { rows: Row[]; title: string }) {
  return (
    <div className="flex flex-col gap-2 md:gap-3">
      {rows.map((row, r) => (
        <div key={r} className="flex flex-col gap-2 sm:flex-row md:gap-3">
          {row.map((m, i) => (
            <figure
              key={`${m.alt}-${i}`}
              className={`relative m-0 w-full overflow-hidden bg-elevated sm:w-auto sm:[flex:var(--ratio)_1_0%] ${
                /* A text panel keeps its shape on wide screens but grows to fit
                   its words on a phone */
                m.kind === "text" ? "min-h-[22rem] sm:min-h-0 sm:[aspect-ratio:var(--ratio)]" : ""
              }`}
              style={
                {
                  "--ratio": m.w / m.h,
                  ...(m.kind === "text" ? {} : { aspectRatio: `${m.w} / ${m.h}` }),
                } as React.CSSProperties
              }
            >
              <Piece media={m} title={title} sizes={sizesFor(row, m)} priority={r === 0} />
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

/** The share of the row this piece takes, for the image optimiser. */
function sizesFor(row: Row, m: Media) {
  const total = row.reduce((sum, x) => sum + x.w / x.h, 0);
  const share = Math.max(1, Math.round(((m.w / m.h) / total) * 100));
  return `(max-width: 640px) 100vw, ${share}vw`;
}

function Piece({
  media,
  title,
  sizes,
  priority,
}: {
  media: Media;
  title: string;
  sizes: string;
  priority: boolean;
}) {
  if (media.kind === "image") {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        priority={priority}
        /* Brand decks are full of flat colour and fine type: keep them crisp */
        quality={90}
        className="object-cover"
      />
    );
  }
  if (media.kind === "text") {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black px-6 py-10 text-center md:px-16">
        <p className="font-serif-editorial max-w-3xl text-[clamp(1.4rem,3.2vw,2.75rem)] italic leading-snug text-white">
          {media.text}
        </p>
      </div>
    );
  }
  if (media.kind === "video") return <LoopingVideo media={media} />;
  return <YouTubePiece media={media} title={title} />;
}

function LoopingVideo({ media }: { media: Extract<Media, { kind: "video" }> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // Play only while on screen, so a long page never runs every clip at once.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload !== "auto") video.preload = "auto";
          void video.play().catch(() => {
            /* autoplay refused: the poster stays */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <video
        ref={ref}
        src={media.src}
        poster={media.poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={media.alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {media.sound && (
        <button
          type="button"
          onClick={() => {
            const video = ref.current;
            setMuted((m) => !m);
            // Unmuting is a user gesture, so playback is allowed to start here.
            if (video && video.paused) void video.play().catch(() => {});
          }}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-accent hover:text-black"
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!muted}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
            {muted ? (
              <path d="m23 9-6 6M17 9l6 6" />
            ) : (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}

function YouTubePiece({
  media,
  title,
}: {
  media: Extract<Media, { kind: "youtube" }>;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [ref, inView] = useInView<HTMLButtonElement>();

  if (playing) {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&cc_load_policy=0`}
        title={`${media.alt} | ${title}`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 h-full w-full [container-type:size]"
      aria-label={`Play ${media.alt}`}
    >
      <Image
        src={media.poster}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, 40vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <YouTubePreview id={media.id} active={inView} vertical={media.h > media.w} />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:scale-110"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}
