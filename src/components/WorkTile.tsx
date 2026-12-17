"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { categoryLabels, youtubeIdFrom, type Work } from "../data/works";
import { VideoModal } from "./VideoModal";
import { YouTubePreview, useInView } from "./YouTubePreview";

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
  const [frameRef, inView] = useInView<HTMLDivElement>();
  const [playerOpen, setPlayerOpen] = useState(false);

  const ytId = work.src ? null : youtubeIdFrom(work.href);
  /** A video file that opens in the on-site player. */
  const file = work.category === "film" ? work.play?.file : undefined;
  const playable = Boolean(ytId || file);
  const internal = work.href?.startsWith("/") ?? false;

  // A local clip plays only while the tile is on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) {
      if (video.preload !== "auto") video.preload = "auto";
      void video.play().catch(() => {
        /* autoplay refused: the still stays put */
      });
    } else {
      video.pause();
    }
  }, [inView]);

  const media = (
    <div
      ref={frameRef}
      className={`relative overflow-hidden bg-elevated [container-type:size] ${
        fill ? "h-full w-full" : `w-full ${aspect}`
      }`}
    >
      {work.poster ? (
        /* The still always fills the tile, so every tile keeps its shape
           whatever the clip or player on top of it is doing. */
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
      ) : !work.src ? (
        /* No media yet: a considered placeholder rather than a broken frame */
        <div className="flex h-full w-full items-center justify-center border border-border p-4">
          <span className="headline text-center text-lg leading-tight text-muted md:text-xl">
            {work.title}
          </span>
        </div>
      ) : null}

      {work.src && (
        <video
          ref={videoRef}
          src={work.src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      )}

      {/* Muted preview over the still, click-through so the tile itself
          stays the control */}
      {ytId && <YouTubePreview id={ytId} active={inView} />}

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
