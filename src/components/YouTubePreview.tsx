"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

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

/** Query string that asks a YouTube embed for captions off and API control. */
export const NO_CAPTIONS = "cc_load_policy=0&enablejsapi=1";

/**
 * YouTube switches captions on by itself when a video autoplays muted. This
 * returns a ref for the iframe and a handler for its onLoad that tells the
 * player to drop captions, a few times over, since it can load them after it
 * starts. The embed URL must include NO_CAPTIONS for the player to listen.
 */
export function useNoCaptions() {
  const frame = useRef<HTMLIFrameElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const hide = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [0, 800, 2000, 4000, 8000].map((ms) =>
      window.setTimeout(() => {
        const win = frame.current?.contentWindow;
        if (!win) return;
        for (const name of ["captions", "cc"]) {
          win.postMessage(
            JSON.stringify({ event: "command", func: "unloadModule", args: [name] }),
            "*"
          );
        }
      }, ms)
    );
  }, []);

  return [frame, hide] as const;
}

/**
 * A muted, looping YouTube preview laid over a still. It loads only while
 * `active` and fades in only once the player reports it is really playing,
 * plus four seconds for YouTube's title and control overlay to clear. If autoplay is blocked
 * (low-power mode, data saver) the still simply stays. Clicks pass through
 * to the control beneath.
 * Sized to cover its frame whatever the frame's shape; `vertical` for Shorts.
 * The frame needs `[container-type:size]`.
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
  const [frame, hideCaptions] = useNoCaptions();

  useEffect(() => {
    if (!active) setReady(false);
    return () => window.clearTimeout(timer.current);
  }, [active]);

  // Playback state reported by the player (needs enablejsapi=1).
  useEffect(() => {
    if (!active) return;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      let data: { event?: string; info?: unknown };
      try {
        data = JSON.parse(e.data);
      } catch {
        return;
      }
      const state =
        data.event === "onStateChange"
          ? data.info
          : data.event === "infoDelivery"
            ? (data.info as { playerState?: number } | undefined)?.playerState
            : undefined;
      if (state === 1 && timer.current === undefined) {
        timer.current = window.setTimeout(() => setReady(true), 4000);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [active, frame]);

  if (!active) return null;

  // 16:9 or 9:16 video scaled to cover a container of any shape.
  const cover = vertical
    ? { width: "max(100cqw, 56.25cqh)", height: "max(100cqh, 177.78cqw)" }
    : { width: "max(100cqw, 177.78cqh)", height: "max(100cqh, 56.25cqw)" };

  return (
    <iframe
      ref={frame}
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&${NO_CAPTIONS}`}
      title=""
      aria-hidden="true"
      tabIndex={-1}
      allow="autoplay; encrypted-media"
      onLoad={() => {
        hideCaptions();
        window.clearTimeout(timer.current);
        timer.current = undefined;
        // Ask the player to start reporting its state to this page. Repeated,
        // as it may not be listening the moment its frame loads.
        for (const ms of [0, 500, 1500, 3000]) {
          window.setTimeout(() => {
            frame.current?.contentWindow?.postMessage(
              JSON.stringify({ event: "listening", id, channel: "widget" }),
              "*"
            );
          }, ms);
        }
      }}
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-700 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
      style={cover}
    />
  );
}
