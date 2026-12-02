"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useCanvasActivity } from "@/context/CanvasActivityContext";

const HeroMusicScene = dynamic(
  () =>
    import("@/components/HeroMusicScene").then((mod) => mod.HeroMusicScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full max-w-4xl items-center justify-center text-sm text-cyan-200/80 sm:h-[430px]">
        Ensamblando emblema 3D...
      </div>
    ),
  }
);

export function HeroMusicClient() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const isCanvasActive = useCanvasActivity("hero-emblem", isVisible);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && entry.intersectionRatio >= 0.05);
      },
      { rootMargin: "0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const threshold = Math.max(1, window.innerHeight * 0.7);
      const progress = Math.min(1, Math.max(0, window.scrollY / threshold));
      wrapperRef.current.style.opacity = String(1 - progress * 0.92);
      wrapperRef.current.style.transform = `translateY(${-progress * 44}px) scale(${1 - progress * 0.06})`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="flex w-full justify-center will-change-transform"
    >
      {isCanvasActive ? (
        <HeroMusicScene isVisible />
      ) : (
        <div
          aria-hidden="true"
          className="h-[340px] w-full max-w-4xl sm:h-[430px]"
        />
      )}
    </div>
  );
}
