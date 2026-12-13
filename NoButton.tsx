"use client";

import { useState } from "react";

const labels = ["No 🙈", "Are you sure?", "Really sure?", "Think again 🥺", "Last chance…", "You can't catch me!"];

export default function NoButton() {
  const [count, setCount] = useState(0);
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
  const [scale, setScale] = useState(1);

  function dodge() {
    const left = 8 + Math.random() * 70;
    const top = 12 + Math.random() * 70;
    setPosition({ left, top });
  }

  function handleClick() {
    setCount((current) => Math.min(current + 1, labels.length - 1));
    setScale((current) => Math.max(.58, current * .9));
    dodge();
  }

  return (
    <button
      type="button"
      onMouseEnter={dodge}
      onFocus={dodge}
      onClick={handleClick}
      style={position ? { position: "fixed", left: `${position.left}%`, top: `${position.top}%`, zIndex: 60, transform: `scale(${scale})` } : { transform: `scale(${scale})` }}
      className="rounded-full border border-white/20 px-8 py-4 text-sm text-white/55 transition-all duration-300 hover:border-rose/50 hover:text-rose focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      aria-label="No, with a playful changing response"
    >
      {labels[count]}
    </button>
  );
}
