"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import FootprintIcon from "./FootprintIcon";

const steps = [
  { side: "left" as const, title: "Design as shoreline", body: "We shape digital spaces the way tide shapes sand—slowly, intentionally, leaving room to breathe." },
  { side: "right" as const, title: "Quiet luxury", body: "Restraint is our craft. Serif rhythm, generous whitespace, and palettes drawn from sun-washed coasts." },
  { side: "left" as const, title: "Craft over noise", body: "No clutter, no trend-chasing. Every interaction is considered, every type choice deliberate." },
  { side: "right" as const, title: "Your digital calm", body: "We build boutique sites for brands who value presence over performance theatre." },
];

function JourneyStep({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <div ref={ref} className="relative grid min-h-[55vh] grid-cols-1 items-center md:grid-cols-2">
      <div className={`px-6 py-12 md:px-12 ${step.side === "left" ? "md:col-start-1 md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-aegean">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 font-display text-3xl text-ink md:text-4xl">{step.title}</h3>
          <p className="mt-4 max-w-md font-body text-lg leading-relaxed text-ink-muted md:text-xl">{step.body}</p>
        </motion.div>
      </div>
    </div>
  );
}

function FootprintMarker({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <div ref={ref} className="absolute left-1/2 z-10 -translate-x-1/2" style={{ top: `${12 + index * 22}%` }}>
      <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
        <FootprintIcon flip={index % 2 === 1} />
      </motion.div>
    </div>
  );
}

export default function Journey() {
  return (
    <section className="relative bg-warm py-8">
      <div className="mx-auto max-w-6xl px-6">
        <motion.header className="mb-16 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="font-display text-xs uppercase tracking-[0.35em] text-aegean">The journey</p>
          <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">Walk with us</h2>
        </motion.header>
      </div>
      <div className="relative mx-auto max-w-5xl">
        <div className="absolute left-1/2 top-0 z-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-sand-deep/50 to-transparent md:w-0.5" aria-hidden />
        <div className="absolute left-1/2 top-0 z-0 h-full w-8 -translate-x-1/2 bg-gradient-to-b from-sand/0 via-sand/40 to-sand/0 md:w-12" aria-hidden />
        {steps.map((_, i) => (<FootprintMarker key={`fp-${i}`} index={i} />))}
        {steps.map((step, i) => (<JourneyStep key={step.title} step={step} index={i} />))}
      </div>
    </section>
  );
}
