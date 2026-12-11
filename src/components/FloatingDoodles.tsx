"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sound } from "@/lib/sound";

const COMPANION_NOTES = [
  "Make a wish on the cake!",
  "Hope today feels extra warm.",
  "Don't forget to read your letter below.",
  "Tiny reminder: you're deeply loved.",
  "Tap the balloons to boop them!",
  "Happy birthday, Farha ✨",
];

const AMBIENT_PETALS = [
  { left: "6%", top: "12%", size: 10, duration: 9, delay: 0, color: "#e8b4ae" },
  { left: "18%", top: "38%", size: 8, duration: 11, delay: 1.5, color: "#d4a373" },
  { left: "86%", top: "18%", size: 11, duration: 10, delay: 0.8, color: "#a3b8a8" },
  { left: "91%", top: "55%", size: 9, duration: 12, delay: 2.1, color: "#e8b4ae" },
  { left: "12%", top: "72%", size: 10, duration: 10.5, delay: 1.2, color: "#e5c3b5" },
  { left: "78%", top: "82%", size: 8, duration: 9.5, delay: 0.4, color: "#d4a373" },
];

export function FloatingDoodles() {
  const [noteIndex, setNoteIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [blinking, setBlinking] = useState(false);

  // Periodic cute blink
  useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 180);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const handleCompanionClick = () => {
    sound.playPop();
    setNoteIndex((prev) => (prev + 1) % COMPANION_NOTES.length);
    setShowBubble(true);
  };

  useEffect(() => {
    if (!showBubble) return;
    const timer = setTimeout(() => setShowBubble(false), 3600);
    return () => clearTimeout(timer);
  }, [showBubble, noteIndex]);

  return (
    <>
      {/* Gentle drifting sparkles in background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {AMBIENT_PETALS.map((p, idx) => (
          <motion.div
            key={idx}
            animate={{
              y: [0, -24, 0],
              x: [0, 10, -6, 0],
              rotate: [0, 180, 360],
              opacity: [0.25, 0.55, 0.25],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
            style={{ left: p.left, top: p.top }}
            className="absolute"
          >
            <svg width={p.size * 2} height={p.size * 2} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                fill={p.color}
              />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Cute interactive bottom-right companion: Mochi the Birthday Bunny */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {showBubble && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.92 }}
              className="max-w-[210px] rounded-2xl rounded-br-sm bg-[#fffdf9] border border-[#e6d6cb] px-3.5 py-2 text-xs font-medium text-[#4a3735] shadow-md"
            >
              {COMPANION_NOTES[noteIndex]}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={handleCompanionClick}
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.92 }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Say hi to little birthday bunny"
          title="Tap me for a tiny note!"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#fffdf9]/95 border border-[#e6d5ca] shadow-[0_8px_22px_rgba(90,56,50,0.14)] backdrop-blur-sm cursor-pointer"
        >
          <svg
            width="42"
            height="42"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Tiny party hat */}
            <path d="M32 6L24 20H40L32 6Z" fill="#d98a88" />
            <circle cx="32" cy="5.5" r="2.5" fill="#d4a373" />
            {/* Ears */}
            <ellipse
              cx="23"
              cy="22"
              rx="4.8"
              ry="11"
              transform="rotate(-14 23 22)"
              fill="#fff9f4"
              stroke="#b99e98"
              strokeWidth="1.6"
            />
            <ellipse
              cx="41"
              cy="22"
              rx="4.8"
              ry="11"
              transform="rotate(14 41 22)"
              fill="#fff9f4"
              stroke="#b99e98"
              strokeWidth="1.6"
            />
            {/* Face */}
            <circle
              cx="32"
              cy="40"
              r="16"
              fill="#fff9f4"
              stroke="#b99e98"
              strokeWidth="1.6"
            />
            {/* Blush */}
            <ellipse
              cx="23"
              cy="42.5"
              rx="3"
              ry="1.8"
              fill="#f3beb6"
              className="transition-opacity duration-300 group-hover:opacity-100 opacity-75"
            />
            <ellipse
              cx="41"
              cy="42.5"
              rx="3"
              ry="1.8"
              fill="#f3beb6"
              className="transition-opacity duration-300 group-hover:opacity-100 opacity-75"
            />
            {/* Eyes (blink state) */}
            {blinking ? (
              <>
                <path d="M24 38.5H28.5" stroke="#3a2d2b" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M35.5 38.5H40" stroke="#3a2d2b" strokeWidth="1.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="26.5" cy="38.5" r="1.8" fill="#3a2d2b" />
                <circle cx="37.5" cy="38.5" r="1.8" fill="#3a2d2b" />
              </>
            )}
            {/* Mouth */}
            <path
              d="M29.8 43C30.6 44 31.4 44 32 43C32.6 44 33.4 44 34.2 43"
              stroke="#3a2d2b"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </motion.button>
      </div>
    </>
  );
}
