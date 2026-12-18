"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";

const formatTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: profile.timeZone,
  }).format(new Date());

const subscribeToClock = (onTick: () => void) => {
  const timer = setInterval(onTick, 30_000);
  return () => clearInterval(timer);
};

function LocalTime() {
  // Empty on the server so the static HTML never shows a stale time.
  const time = useSyncExternalStore(subscribeToClock, formatTime, () => "");

  return <span className="tabular-nums">{time || "--:--"}</span>;
}

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-svh px-6 md:px-10 pt-36 pb-10 flex flex-col justify-end"
      style={{ "--intro-delay": "1.25s" } as React.CSSProperties}
    >

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <p className="label rise" style={{ "--d": 0 } as React.CSSProperties}>
          {profile.role} <span className="text-accent">/</span> {profile.location}
        </p>

        <h1 className="mt-6 font-extrabold tracking-[-0.045em] leading-[0.9] text-[clamp(3.4rem,13vw,11.5rem)]">
          <span className="block rise" style={{ "--d": 1 } as React.CSSProperties}>
            Lagbalu
          </span>
          <span className="block rise" style={{ "--d": 2 } as React.CSSProperties}>
            Lateef<span className="text-accent">.</span>
          </span>
        </h1>

        <div className="mt-10 md:mt-14 grid md:grid-cols-12 gap-8 items-end">
          <p
            className="rise md:col-span-7 text-xl md:text-2xl leading-snug font-extralight text-paper/90"
            style={{ "--d": 4 } as React.CSSProperties}
          >
            Also known as <span className="font-normal text-paper">Deevoe</span>. {profile.headline}{" "}
            <span className="text-mute">
              {profile.yearsOfExperience}+ years shipping web apps, APIs and realtime systems with
              TypeScript and Go.
            </span>
          </p>

          <div
            className="rise md:col-span-5 flex flex-wrap md:justify-end gap-3"
            style={{ "--d": 5 } as React.CSSProperties}
          >
            <a
              href="#work"
              className="inline-flex items-center gap-3 bg-paper text-ink rounded-full pl-6 pr-5 py-3.5 font-normal transition-colors duration-300 hover:bg-accent"
            >
              See my work
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m0 0-6-6m6 6 6-6" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center border border-line rounded-full px-6 py-3.5 transition-colors duration-300 hover:border-paper"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div
          className="rise mt-14 md:mt-20 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-x-8 gap-y-2 label"
          style={{ "--d": 7 } as React.CSSProperties}
        >
          <span>
            Lagos <LocalTime /> <abbr title="West Africa Time" className="no-underline">WAT</abbr>
          </span>
          <span className="hidden sm:inline">Working with teams worldwide</span>
          <span>Since {profile.startYear}</span>
        </div>
      </div>
    </section>
  );
}
