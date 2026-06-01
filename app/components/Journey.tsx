"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";

const philosophy = [
  {
    title: "Design as shoreline",
    body: "We shape digital spaces the way tide shapes sand—slowly, intentionally, leaving room to breathe.",
    side: "left" as const,
  },
  {
    title: "Quiet luxury",
    body: "Restraint is our craft. Serif rhythm, generous whitespace, and palettes drawn from sun-washed coasts.",
    side: "right" as const,
  },
  {
    title: "Craft over noise",
    body: "No clutter, no trend-chasing. Every interaction is considered, every type choice deliberate.",
    side: "left" as const,
  },
  {
    title: "Your digital calm",
    body: "We build boutique sites for brands who value presence over performance theatre.",
    side: "right" as const,
  },
];

/** Natural stride: L/R alternating, each foot at its own scroll threshold */
const footsteps = [
  { foot: "left" as const, at: 0.1, top: "8%", offset: -56 },
  { foot: "right" as const, at: 0.15, top: "14%", offset: 56 },
  { foot: "left" as const, at: 0.22, top: "22%", offset: -52 },
  { foot: "right" as const, at: 0.28, top: "30%", offset: 52 },
  { foot: "left" as const, at: 0.35, top: "38%", offset: -48 },
  { foot: "right" as const, at: 0.42, top: "46%", offset: 48 },
  { foot: "left" as const, at: 0.5, top: "54%", offset: -44 },
  { foot: "right" as const, at: 0.58, top: "62%", offset: 44 },
  { foot: "left" as const, at: 0.66, top: "70%", offset: -40 },
  { foot: "right" as const, at: 0.74, top: "78%", offset: 40 },
];

function FootprintLand({
  side,
  offset,
  landed,
}: {
  side: "left" | "right";
  offset: number;
  landed: boolean;
}) {
  if (!landed) return null;

  return (
    <motion.div
      className="footprint-land absolute left-1/2"
      style={{ marginLeft: offset }}
      initial={{ scale: 1.2, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.6 }}
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 16,
        mass: 0.8,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/footprint.png"
        alt=""
        className={`footprint-img block h-[4.5rem] w-auto md:h-24 ${
          side === "left" ? "-scale-x-100" : ""
        }`}
        aria-hidden
      />
    </motion.div>
  );
}

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [p, setP] = useState(0);
  const [landed, setLanded] = useState(() => footsteps.map(() => false));

  useMotionValueEvent(progress, "change", (v) => {
    setP(v);
    setLanded((prev) => {
      let changed = false;
      const next = [...prev];
      footsteps.forEach((step, i) => {
        if (v >= step.at && !next[i]) {
          next[i] = true;
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  });

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative bg-cream py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <header className="mb-20 md:mb-28">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-aegean">
            The journey
          </p>
          <h2 className="mt-5 font-display text-4xl font-light leading-[1.2] text-ink md:text-5xl">
            Walk with us
          </h2>
        </header>
      </div>

      <div className="relative mx-auto min-h-[240vh] max-w-5xl">
        {/* Footprints only — no timeline bar */}
        {footsteps.map((step, i) => (
          <div
            key={i}
            className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2"
            style={{ top: step.top }}
          >
            <FootprintLand
              side={step.foot}
              offset={step.offset}
              landed={landed[i]}
            />
          </div>
        ))}

        <div className="relative z-20 space-y-28 md:space-y-40">
          {philosophy.map((item, i) => (
            <PhilosophyBlock
              key={item.title}
              item={item}
              index={i}
              progress={p}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PhilosophyBlock({
  item,
  index,
  progress,
}: {
  item: (typeof philosophy)[0];
  index: number;
  progress: number;
}) {
  const reveal = 0.12 + index * 0.12;
  const visible = progress >= reveal;
  const lift = Math.min(1, Math.max(0, (progress - reveal) / 0.08));

  return (
    <motion.article
      className={`max-w-sm px-4 md:max-w-md md:px-8 ${
        item.side === "left"
          ? "mr-auto text-left md:ml-[4%] md:mr-auto"
          : "ml-auto text-right md:ml-auto md:mr-[4%]"
      }`}
      initial={false}
      animate={{
        opacity: visible ? 0.15 + lift * 0.85 : 0,
        y: visible ? (1 - lift) * 20 : 28,
      }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="font-display text-[0.65rem] uppercase tracking-[0.35em] text-aegean">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="mt-5 font-display text-3xl font-light leading-[1.25] text-ink md:text-4xl">
        {item.title}
      </h3>
      <p className="mt-5 font-display text-lg font-light leading-[1.75] text-ink-muted md:text-xl md:leading-[1.8]">
        {item.body}
      </p>
    </motion.article>
  );
}
