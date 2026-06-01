"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Logo from "./Logo";

const WaterSea = dynamic(() => import("./WaterSea"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-cream" />,
});

export default function Hero() {
  return (
    <header className="relative h-[100svh] min-h-[560px] w-full shrink-0 overflow-hidden bg-cream">
      <WaterSea />

      <div className="pointer-events-none absolute inset-0 z-10 flex h-full flex-col bg-gradient-to-b from-cream/20 via-transparent to-cream/80">
        <nav className="pointer-events-auto flex items-center justify-between px-6 py-8 md:px-12">
          <Logo />
          <a
            href="#journey"
            className="font-display text-sm tracking-[0.22em] text-ink/75 transition-colors hover:text-ink"
          >
            Philosophy
          </a>
        </nav>

        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <motion.p
            className="font-display text-xs uppercase tracking-[0.4em] text-ink/65"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            Boutique web design
          </motion.p>
          <motion.h1
            className="mt-6 font-display text-5xl font-light leading-[1.15] text-ink md:text-7xl md:leading-[1.1]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            SAND Studio
          </motion.h1>
          <motion.p
            className="mt-6 max-w-md font-display text-xl font-light italic leading-[1.65] text-ink/70 md:text-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            Digital calm, shaped like the sea
          </motion.p>
        </div>

        <motion.p
          className="pb-10 text-center font-display text-[0.65rem] uppercase tracking-[0.35em] text-ink/45"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.7 }}
        >
          Scroll to walk
        </motion.p>
      </div>
    </header>
  );
}
