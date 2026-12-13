"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { content } from "@/lib/content";

export default function Story() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="story" className="relative z-10 py-28 sm:py-36">
      <div className="section-shell">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .5 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[.35em] text-gold">The chapters</p>
          <h2 className="font-display text-4xl sm:text-6xl">A thousand little <span className="gold-text italic">moments.</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">A few memories from a story that means more to me than words can say.</p>
        </motion.div>
        <div className="space-y-20 sm:space-y-28">
          {content.storyMilestones.map((milestone, index) => (
            <motion.article
              key={milestone.title}
              initial={reduceMotion ? false : { opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .2 }}
              transition={{ duration: .75 }}
              className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="photo-frame aspect-[4/3]">
                <Image src={milestone.image} alt={milestone.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="max-w-lg">
                <p className="mb-4 text-xs uppercase tracking-[.3em] text-gold/80">{milestone.date}</p>
                <h3 className="font-display text-3xl leading-tight text-rose sm:text-4xl">{milestone.title}</h3>
                <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">{milestone.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
