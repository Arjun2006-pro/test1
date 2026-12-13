"use client";

import { motion, useReducedMotion } from "framer-motion";
import { content } from "@/lib/content";

export default function Reasons() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="reasons" className="relative z-10 overflow-hidden border-y border-gold/10 bg-white/[.02] py-24 sm:py-32">
      <div className="section-shell text-center">
        <p className="mb-4 text-xs uppercase tracking-[.35em] text-gold">If I had to put it into words</p>
        <h2 className="font-display text-4xl sm:text-6xl">A few of my <span className="gold-text italic">favourite reasons.</span></h2>
      </div>
      <div className="mt-14 overflow-hidden">
        <motion.div
          className="flex w-max gap-5"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 48, ease: "linear", repeat: Infinity }}
        >
          {[...content.reasons, ...content.reasons].map((reason, index) => (
            <div key={`${index}-${reason}`} className="flex min-h-28 w-[280px] items-center justify-center rounded-2xl border border-gold/20 bg-[#111016] px-7 text-center font-display text-xl italic text-rose sm:w-[360px] sm:text-2xl">
              <span className="mr-3 text-gold">♡</span>{reason}
            </div>
          ))}
        </motion.div>
      </div>
      <p className="mt-10 text-center text-xs tracking-[.18em] text-white/35">And these are only the beginning.</p>
    </section>
  );
}
