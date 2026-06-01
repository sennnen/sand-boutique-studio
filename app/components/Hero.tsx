"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Logo from "./Logo";

const WireframeWaves = dynamic(() => import("./WireframeWaves"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-warm" />,
});

export default function Hero() {
  return (
    <header className="relative flex min-h-screen flex-col overflow-hidden bg-warm">
      <WireframeWaves />
      <div className="relative z-10 flex flex-1 flex-col">
        <nav className="flex items-center justify-between px-6 py-8 md:px-12">
          <Logo />
          <a href="#journey" className="font-body text-sm tracking-wide text-ink-muted transition-colors hover:text-ink">Philosophy</a>
        </nav>
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
          <motion.p className="font-body text-sm uppercase tracking-[0.35em] text-aegean" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>Boutique web design</motion.p>
          <motion.h1 className="mt-6 max-w-3xl font-display text-5xl leading-tight text-ink md:text-7xl md:leading-[1.05]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35 }}>Digital experiences,<span className="block font-normal italic text-aegean">shaped like the sea</span></motion.h1>
          <motion.p className="mt-8 max-w-lg font-body text-lg leading-relaxed text-ink-muted md:text-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>SAND Studio crafts minimalist websites for brands who believe calm is the ultimate luxury.</motion.p>
        </div>
      </div>
    </header>
  );
}
