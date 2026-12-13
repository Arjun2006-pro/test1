"use client";

import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import NoButton from "@/components/NoButton";
import { content } from "@/lib/content";

type ProposalProps = { onYes: () => void };

export default function Proposal({ onYes }: ProposalProps) {
  const reduceMotion = useReducedMotion();

  function sayYes() {
    confetti({
      particleCount: 150,
      spread: 85,
      origin: { y: .65 },
      colors: ["#d4af37", "#f5c2c7", "#fff4d6", "#ffffff"]
    });
    onYes();
  }

  return (
    <section id="proposal" className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-5 py-28 text-center">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: .92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: .5 }}
        className="absolute h-72 w-72 rounded-full bg-gold/10 blur-[100px]"
      />
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mb-8 text-xs uppercase tracking-[.35em] text-gold"
      >
        From the bottom of my heart
      </motion.p>
      <motion.h2
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-5xl font-display text-5xl leading-tight text-[#fff8eb] sm:text-7xl md:text-8xl"
      >
        {content.proposalText}
      </motion.h2>
      <p className="relative mt-7 max-w-lg text-sm leading-7 text-white/55 sm:text-base">I don't need a perfect answer. I just hope we get to keep writing this story together.</p>
      <div className="relative mt-12 flex min-h-20 flex-wrap items-center justify-center gap-5">
        <button
          type="button"
          onClick={sayYes}
          className="rounded-full bg-gold px-10 py-4 text-sm font-semibold tracking-wide text-[#17130a] shadow-[0_0_35px_rgba(212,175,55,.22)] transition hover:scale-105 hover:bg-[#e7c85b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label="Yes, I accept the proposal"
        >
          Yes 💍
        </button>
        <NoButton />
      </div>
    </section>
  );
}
