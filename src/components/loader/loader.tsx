"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * A short intro overlay. The page underneath is always rendered (and
 * server-rendered), so search engines and slow connections get the content
 * straight away; this only covers it for about a second.
 */
export default function Loader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"counting" | "leaving" | "gone">("counting");

  const reducedMotion = usePrefersReducedMotion(false);

  useEffect(() => {
    if (reducedMotion) return;

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setPhase("leaving");
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = setTimeout(() => setPhase("gone"), 750);
    return () => clearTimeout(timer);
  }, [phase]);

  if (reducedMotion || phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-paper text-ink flex items-end justify-between px-6 md:px-10 pb-6 md:pb-8 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
      style={{ transform: phase === "leaving" ? "translateY(-100%)" : "none" }}
    >
      <span className="text-2xl md:text-3xl font-extrabold tracking-tighter">DEEVOE</span>
      <span className="font-mono text-6xl md:text-8xl tabular-nums leading-none">
        {String(count).padStart(3, "0")}
      </span>
    </div>
  );
}
