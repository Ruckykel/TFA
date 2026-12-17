"use client";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";

/**
 * Full-screen player, with sound and controls, so the visitor watches on the
 * site instead of leaving for YouTube. Plays a YouTube video or a file from
 * /public. Closes on the button, a click outside the video, or Escape.
 */
export function VideoModal({
  youtubeId,
  file,
  poster,
  title,
  onClose,
}: {
  youtubeId?: string;
  file?: string;
  poster?: string;
  title: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  /* Portalled to <body> so a tile's overflow or transform can't clip it. */
  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4 animate-[fadeIn_200ms_ease-out] md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:text-accent md:right-8 md:top-8"
        aria-label="Close video"
      >
        Close
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <div
        className="relative aspect-video animate-[modalIn_300ms_ease-out]"
        /* Widest 16:9 frame that fits both the screen width and 85% of its height */
        style={{ width: "min(72rem, 100%, calc(85vh * 16 / 9))" }}
        onClick={(e) => e.stopPropagation()}
      >
        {file ? (
          <video
            className="absolute inset-0 h-full w-full bg-black"
            src={file}
            poster={poster}
            controls
            autoPlay
            playsInline
            aria-label={title}
          />
        ) : (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1&cc_load_policy=0`}
            title={`${title} | TFA Studios`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        )}
      </div>
    </div>,
    document.body
  );
}
