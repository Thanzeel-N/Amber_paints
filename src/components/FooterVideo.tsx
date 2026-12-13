"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function FooterVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const enabled = useRef<boolean | null>(null);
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
      if (visible && !document.hidden && (enabled.current ?? !reduced.matches)) {
        video.play().catch(() => setPlaying(false));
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

  function togglePlayback() {
    const video = ref.current;
    if (!video) return;
    enabled.current = !playing;
    if (playing) {
      video.pause();
      return;
    }
    // Keep play() inside the click gesture when autoplay is restricted.
    if (video.error) {
      video.src = "/wall-roller.mp4";
      setSource("/wall-roller.mp4");
    }
    video.play().catch(() => setPlaying(false));
  }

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
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        src={nearby ? source : undefined}
        onError={() => {
          setPlaying(false);
          // A decode failure after playback starts bypasses native source fallback.
          setSource("/wall-roller.webm");
        }}
        className="pointer-events-none absolute inset-0 -z-20 size-full object-cover object-[50%_center] sm:object-[57%_center] lg:object-[69%_center]"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-white/95 via-white/80 via-36% to-transparent sm:via-white/50 sm:via-30% sm:to-62%" />
      <button
        type="button"
        aria-label={playing ? "Pause painting video" : "Play painting video"}
        onClick={togglePlayback}
        className="absolute top-52 right-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-black/10 bg-white/90 text-foreground shadow-sm transition-colors hover:bg-white hover:text-accent sm:top-60 sm:right-7 lg:top-[clamp(270px,23vw,440px)]"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </>
  );
}
