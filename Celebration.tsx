"use client";

import Image from "next/image";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { content } from "@/lib/content";

export default function Celebration() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const colors = ["#d4af37", "#f5c2c7", "#fff4d6"];
    const end = Date.now() + 5000;
    let frame = 0;
    const interval = window.setInterval(() => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors
      });
      frame += 1;
      if (Date.now() > end || frame > 30) window.clearInterval(interval);
    }, 160);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <motion.section
      id="celebration"
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .8 }}
      className="relative z-10 px-5 py-28 text-center"
      aria-live="polite"
    >
      <div className="section-shell">
        <p className="mb-5 text-xs uppercase tracking-[.35em] text-gold">A new chapter begins</p>
        <h2 className="gold-text font-display text-5xl sm:text-7xl">SHE SAID YES! 💍</h2>
        <div className="photo-frame mx-auto mt-12 aspect-[4/3] w-full max-w-2xl">
          <Image src="/photos/4.jpg" alt="A favourite photo to celebrate this moment" fill sizes="(max-width: 768px) 100vw, 672px" className="object-cover" />
        </div>
        <p className="mx-auto mt-10 max-w-2xl font-display text-2xl italic leading-relaxed text-rose sm:text-3xl">{content.yesMessage}</p>
        <p className="mt-8 text-sm tracking-[.2em] text-white/45">ALWAYS, AND IN ALL WAYS. ♡</p>
      </div>
    </motion.section>
  );
}
