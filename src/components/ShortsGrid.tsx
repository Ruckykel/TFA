"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { YouTubePreview, useInView } from "./YouTubePreview";
import type { Work } from "../data/works";

/**
 * Vertical shorts that play right on the page.
 *
 * Every short plays silently on loop while it is on screen; pressing it
 * plays it from the start with sound.
 * - `play.file`: a local vertical video; gets native controls once pressed.
 * - `play.youtubeId`: a muted YouTube preview over the thumbnail, swapped
 *   for the full player on click.
 * - neither yet: a 9:16 placeholder with the title.
 */
export function ShortsGrid({ shorts }: { shorts: Work[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5">
      {shorts.map((s, i) => (
        <li key={`${s.title}-${i}`}>
          <Short short={s} />
          <p className="mt-2 text-sm font-medium">{s.title}</p>
        </li>
      ))}
    </ul>
  );
}

function Short({ short }: { short: Work }) {
  const [playing, setPlaying] = useState(false);
  const [frameRef, inView] = useInView<HTMLDivElement>();
  const videoRef = useRef<HTMLVideoElement>(null);
  const frame =
    "relative aspect-[9/16] w-full overflow-hidden border-2 border-black bg-black [container-type:size]";

  // A local short loops silently while on screen, until it is pressed.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || playing) return;
    if (inView) void video.play().catch(() => {});
    else video.pause();
  }, [inView, playing]);

  if (short.play?.file) {
    return (
      <div ref={frameRef} className={frame}>
        <video
          ref={videoRef}
          src={short.play.file}
          poster={short.poster ?? undefined}
          muted={!playing}
          loop={!playing}
          controls={playing}
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
        {!playing && (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              const video = videoRef.current;
              if (video) {
                video.currentTime = 0;
                video.muted = false;
                void video.play().catch(() => {});
              }
            }}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play ${short.title} with sound`}
          >
            <PlayIcon />
          </button>
        )}
      </div>
    );
  }

  const id = short.play?.youtubeId;
  if (id) {
    return (
      <div ref={frameRef} className={frame}>
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&cc_load_policy=0`}
            title={`${short.title} | TFA Studios`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play ${short.title}`}
          >
            <Image
              src={short.poster ?? `https://img.youtube.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, 20vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <YouTubePreview id={id} active={inView} vertical />
            <PlayIcon />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`${frame} flex items-center justify-center border-border bg-elevated`}>
      <span className="headline px-3 text-center text-base leading-tight text-muted">
        {short.title}
      </span>
    </div>
  );
}

function PlayIcon() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:scale-110"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}
