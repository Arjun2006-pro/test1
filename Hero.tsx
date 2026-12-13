"use client";

import { motion, useReducedMotion } from "framer-motion";
import { content } from "@/lib/content";
import MusicToggle from "@/components/MusicToggle";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
      <div className="absolute right-6 top-6"><MusicToggle /></div>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .9 }}
        className="mb-7 text-xs uppercase tracking-[.42em] text-gold/80"
      >
        {content.heroEyebrow}
      </motion.div>
      <motion.p
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .25, duration: 1 }}
        className="mb-5 font-display text-2xl italic text-rose sm:text-3xl"
      >
        For {content.herName}
      </motion.p>
      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .4, duration: 1 }}
        className="max-w-5xl font-display text-5xl leading-[1.08] text-[#fff9ee] sm:text-7xl md:text-8xl"
      >
        Some stories feel like <span className="gold-text italic">destiny.</span>
      </motion.h1>
      <motion.p
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .9, duration: 1 }}
        className="mt-8 text-base tracking-wide text-white/65 sm:text-lg"
      >
        {content.heroLine}
      </motion.p>
      <motion.a
        href="#story"
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-9 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[.3em] text-gold/70"
        aria-label="Scroll to our story"
      >
        <span>Our story</span><span className="text-xl">↓</span>
      </motion.a>
    </section>
  );
}
