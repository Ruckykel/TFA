"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { categoryLabels, youtubeIdFrom, type Work } from "../data/works";
import { VideoModal } from "./VideoModal";

type Props = {
  work: Work;
  /** Tailwind aspect class, e.g. "aspect-[3/4]". Ignored when `fill` is set. */
  aspect?: string;
  /** Stretch to the parent grid cell instead of imposing an aspect ratio. */
  fill?: boolean;
  className?: string;
  sizes?: string;
};

/**
 * One project cell.
 *
 * - A local clip (`src`) plays silently on loop.
 * - A YouTube project plays a muted, looping preview of itself while the tile
 *   is on screen, and clicking opens the full video, with sound, in a player
 *   on the site instead of sending the visitor to YouTube.
 * - A video file (`play.file`) shows its still and opens in the same player.
 * - A project page link opens the project.
 * - Otherwise the still, or a typographic placeholder if there's no media.
 *
 * Previews only run while the tile is in view (and never under reduced
 * motion), so a wall of tiles never plays everything at once.
 */
export function WorkTile({
  work,
  aspect = "aspect-[4/3]",
  fill = false,
  className = "",
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  /** Preview has loaded and had a moment to start: safe to show over the still. */
  const [previewReady, setPreviewReady] = useState(false);
  const readyTimer = useRef<number | undefined>(undefined);

  const ytId = work.src ? null : youtubeIdFrom(work.href);
  /** A video file that opens in the on-site player. */
  const file = work.category === "film" ? work.play?.file : undefined;
  const playable = Boolean(ytId || file);
  const internal = work.href?.startsWith("/") ?? false;

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          window.clearTimeout(readyTimer.current);
          setPreviewReady(false);
        }
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting) {
          if (video.preload !== "auto") video.preload = "auto";
          void video.play().catch(() => {
            /* autoplay refused — the poster stays put */
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "100px 0px", threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(readyTimer.current);
    };
  }, []);

  const media = (
    <div
      ref={frameRef}
      className={`relative overflow-hidden bg-elevated [container-type:size] ${
        fill ? "h-full w-full" : `w-full ${aspect}`
      }`}
    >
      {work.src ? (
        <video
          ref={videoRef}
          src={work.src}
          poster={work.poster ?? undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : work.poster ? (
        <Image
          src={work.poster}
          alt={work.title}
          fill
          /* Remote thumbnails pass straight through; local stills are
             resized by the image optimiser. */
          unoptimized={/^https?:\/\//.test(work.poster)}
          sizes={sizes}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        /* No media yet — a considered placeholder rather than a broken frame */
        <div className="flex h-full w-full items-center justify-center border border-border p-4">
          <span className="headline text-center text-lg leading-tight text-muted md:text-xl">
            {work.title}
          </span>
        </div>
      )}

      {/* Muted preview over the thumbnail. Sized to cover the tile whatever
          its shape (16:9 video into a square or wide cell), and click-through
          so the tile itself stays the control. */}
      {ytId && inView && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1`}
          title=""
          aria-hidden="true"
          tabIndex={-1}
          allow="autoplay; encrypted-media"
          /* The still stays visible while YouTube buffers and shows its title
             overlay; the video fades in once it has had time to start. */
          onLoad={() => {
            window.clearTimeout(readyTimer.current);
            readyTimer.current = window.setTimeout(() => setPreviewReady(true), 2500);
          }}
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-700 ${
            previewReady ? "opacity-100" : "opacity-0"
          }`}
          style={{
            width: "max(100cqw, 177.78cqh)",
            height: "max(100cqh, 56.25cqw)",
          }}
        />
      )}

      {/* Label reveals on hover, keeping the wall clean at rest */}
      {(work.poster || work.src) && (
        <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex w-full items-end justify-between gap-3 p-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
                {categoryLabels[work.category]}
              </p>
              <p className="mt-1 text-sm font-medium text-white">{work.title}</p>
            </div>
            {playable && (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-black">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const shell = `group block w-full text-left ${fill ? "h-full" : ""} ${className}`;

  if (playable) {
    return (
      <>
        <button
          type="button"
          onClick={() => setPlayerOpen(true)}
          className={`${shell} cursor-pointer`}
          aria-label={`Play ${work.title}`}
        >
          {media}
        </button>
        {playerOpen && (
          <VideoModal
            youtubeId={ytId ?? undefined}
            file={file}
            poster={work.poster ?? undefined}
            title={work.title}
            onClose={() => setPlayerOpen(false)}
          />
        )}
      </>
    );
  }

  if (!work.href) {
    return <div className={shell}>{media}</div>;
  }

  /* Project pages open in place; outside links in a new tab. */
  return (
    <Link
      href={work.href}
      {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      className={shell}
      aria-label={`${work.title}, ${categoryLabels[work.category]}`}
    >
      {media}
    </Link>
  );
}
