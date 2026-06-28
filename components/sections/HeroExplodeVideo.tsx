"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, type MotionValue } from "motion/react";

/**
 * Scroll-scrubbed hero video: the clip never auto-plays — its currentTime is
 * driven by the hero's scroll progress (assembled → exploded). The source is
 * encoded all-intra so seeking is smooth. Seeks are coalesced to one per frame.
 * Reduced motion holds the first (assembled) frame; mobile never loads the file.
 */
export function HeroExplodeVideo({ progress }: { progress: MotionValue<number> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const target = useRef(0);
  const raf = useRef(0);
  const [mounted, setMounted] = useState(false);

  // Only load/render the video on large screens (the column is hidden on mobile).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setMounted(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Paint the first frame once metadata is ready (we never call play()).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const seekStart = () => {
      try {
        v.currentTime = 0.0001;
      } catch {
        /* not seekable yet */
      }
    };
    if (v.readyState >= 1) seekStart();
    else v.addEventListener("loadedmetadata", seekStart, { once: true });
    return () => v.removeEventListener("loadedmetadata", seekStart);
  }, [mounted]);

  // Map scroll progress -> currentTime, coalescing to one seek per animation frame.
  useMotionValueEvent(progress, "change", (p) => {
    const v = videoRef.current;
    if (!v || reduce || !v.duration || Number.isNaN(v.duration)) return;
    target.current = Math.min(Math.max(p, 0), 1) * (v.duration - 0.05);
    if (!raf.current) {
      raf.current = requestAnimationFrame(() => {
        raf.current = 0;
        const vid = videoRef.current;
        if (vid && vid.seekable.length) {
          try {
            vid.currentTime = target.current;
          } catch {
            /* ignore mid-seek errors */
          }
        }
      });
    }
  });

  useEffect(
    () => () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    },
    []
  );

  if (!mounted) return null;

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-contain mix-blend-screen"
      src="/hero/explode.mp4"
      poster="/hero/explode-poster.webp"
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden
    />
  );
}
