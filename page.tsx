"use client";

import { useState } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Reasons from "@/components/Reasons";
import Proposal from "@/components/Proposal";
import Celebration from "@/components/Celebration";
import { content } from "@/lib/content";

export default function HomePage() {
  const [accepted, setAccepted] = useState(false);

  async function handleYes() {
    if (accepted) return;
    setAccepted(true);
    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_URL;
    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            answer: "Yes",
            name: content.herName,
            message: "The proposal was accepted!",
            submittedAt: new Date().toISOString()
          })
        });
      } catch {
        // The celebration should still appear if the optional notification endpoint is unavailable.
      }
    }
    window.setTimeout(() => {
      document.getElementById("celebration")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10">
        <Hero />
        <Story />
        <Reasons />
        <section className="relative z-10 px-6 py-28 text-center">
          <p className="mx-auto max-w-3xl font-display text-3xl italic leading-relaxed text-rose/90 sm:text-5xl">
            “There's one question I've been waiting to ask…”
          </p>
          <div className="mx-auto mt-10 h-1 w-16 rounded-full bg-gold/70 shadow-[0_0_35px_12px_rgba(212,175,55,.16)]" />
        </section>
        <Proposal onYes={handleYes} />
        {accepted && <Celebration />}
        <footer className="relative z-10 border-t border-gold/10 px-6 py-9 text-center text-xs tracking-wider text-white/40">
          Made with <span className="text-rose">♥</span> by {content.footerName} <span className="mx-2 text-gold/40">·</span> {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
        </footer>
      </div>
    </main>
  );
}
