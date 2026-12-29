"use client";

import { useEffect, useRef, useState } from "react";

export function FooterVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState("/wall-roller.mp4");
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "450px" });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !nearby) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !reduced.matches) {
        video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, [source, nearby]);

  return (
    <>
      <video
        ref={ref}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        poster={nearby ? "/wall-roller.webp" : undefined}
        src={nearby ? source : undefined}
        onError={() => {
          // A decode failure after playback starts bypasses native source fallback.
          setSource("/wall-roller.webm");
        }}
        style={{ filter: "hue-rotate(-103deg)" }}
        className="pointer-events-none absolute inset-0 -z-20 size-full object-cover object-[50%_center] sm:object-[57%_center] lg:object-[69%_center]"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-white/95 via-white/80 via-36% to-transparent sm:via-white/50 sm:via-30% sm:to-62%" />
    </>
  );
}
