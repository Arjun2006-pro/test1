"use client";

import { useRef, useState } from "react";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setAvailable(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <audio ref={audioRef} src="/music.mp3" loop preload="none" />
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={playing ? "Pause background music" : "Play background music"}
        className="rounded-full border border-gold/40 bg-black/30 px-4 py-2 text-xs tracking-[.18em] text-gold transition hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      >
        {playing ? "Ⅱ  MUSIC ON" : "♫  MUSIC"}
      </button>
      {!available && <span className="text-xs text-rose/80">Add /public/music.mp3</span>}
    </div>
  );
}
