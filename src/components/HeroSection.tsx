"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowDown, Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { sound } from "@/lib/sound";

interface BalloonProps {
  color: string;
  stringHeight?: number;
  label?: string;
  initialX: string;
  initialY: string;
  delay?: number;
}

function PlayfulBalloon({
  color,
  stringHeight = 46,
  initialX,
  initialY,
  delay = 0,
}: BalloonProps) {
  const [popped, setPopped] = useState(false);

  const handlePop = (e: React.MouseEvent<HTMLButtonElement>) => {
    sound.playPop();
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 22,
      spread: 55,
      startVelocity: 18,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: [color, "#fffdf9", "#d4a373"],
    });
    setPopped(true);
    setTimeout(() => setPopped(false), 2200);
  };

  return (
    <motion.div
      style={{ left: initialX, top: initialY }}
      animate={{
        y: [0, -14, 0],
        rotate: [-2.5, 2.5, -2.5],
      }}
      transition={{
        duration: 4.5 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className="absolute z-10 hidden sm:block"
    >
      <motion.button
        type="button"
        onClick={handlePop}
        animate={popped ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.12, y: -4 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 320, damping: 16 }}
        aria-label="Pop floating birthday balloon"
        className="cursor-pointer focus:outline-none"
      >
        <svg
          width="54"
          height={64 + stringHeight}
          viewBox={`0 0 54 ${64 + stringHeight}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Balloon body */}
          <ellipse cx="27" cy="28" rx="22" ry="26" fill={color} />
          {/* Soft highlight */}
          <ellipse
            cx="19"
            cy="19"
            rx="5"
            ry="9"
            transform="rotate(-22 19 19)"
            fill="white"
            fillOpacity="0.42"
          />
          {/* Cute tiny kawaii face */}
          <circle cx="21" cy="28" r="1.7" fill="#3a2d2b" fillOpacity="0.7" />
          <circle cx="33" cy="28" r="1.7" fill="#3a2d2b" fillOpacity="0.7" />
          <path
            d="M24.5 31.5C25.8 33 28.2 33 29.5 31.5"
            stroke="#3a2d2b"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Knot */}
          <path d="M24 54L27 58L30 54H24Z" fill={color} />
          {/* Curved string */}
          <path
            d={`M27 58 Q22 ${58 + stringHeight * 0.4} 28 ${58 + stringHeight * 0.75} T26 ${58 + stringHeight}`}
            stroke="#c9b4ae"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      </motion.button>
    </motion.div>
  );
}

export function HeroSection() {
  const [cheerCount, setCheerCount] = useState(0);

  const handleSparkleCheer = () => {
    sound.playCelebrate();
    setCheerCount((c) => c + 1);
    confetti({
      particleCount: 65,
      spread: 85,
      origin: { y: 0.45 },
      colors: ["#d98a88", "#e8c5b8", "#a3b8a8", "#d4a373", "#f7e3de"],
    });
  };

  return (
    <section className="relative min-h-[86vh] flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center overflow-hidden">
      {/* Interactive poppable pastel balloons */}
      <PlayfulBalloon color="#e9b2ad" initialX="8%" initialY="18%" delay={0} />
      <PlayfulBalloon color="#c5d6c7" initialX="15%" initialY="56%" delay={1.1} />
      <PlayfulBalloon color="#ebd1b3" initialX="84%" initialY="20%" delay={0.6} />
      <PlayfulBalloon color="#dfc6d5" initialX="80%" initialY="58%" delay={1.5} />

      {/* Cute top mini bunting */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e6d5cb] bg-[#fffdf9]/90 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-[#8f6c68] shadow-xs"
      >
        <span className="inline-block h-2 w-2 rounded-full bg-[#c97270] animate-pulse" />
        <span>{BIRTHDAY_CONFIG.editionLabel}</span>
      </motion.div>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-[#2b2120] leading-[1.05]"
      >
        Happy Birthday,{" "}
        <span className="relative inline-block italic text-[#b85c5c]">
          {BIRTHDAY_CONFIG.recipientName}.
          {/* Hand-drawn underline */}
          <motion.svg
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.65, ease: "easeOut" }}
            viewBox="0 0 240 20"
            className="absolute -bottom-2 left-0 w-full h-4 overflow-visible pointer-events-none"
          >
            <motion.path
              d="M6 12 Q 115 2 234 11"
              fill="none"
              stroke="#d98a88"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </motion.svg>
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.28 }}
        className="mt-7 max-w-lg text-base sm:text-lg text-[#6e5d5b] leading-relaxed"
      >
        {BIRTHDAY_CONFIG.heroSubtitle}
      </motion.p>

      {/* Interactive buttons */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.42 }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
      >
        <motion.button
          type="button"
          onClick={handleSparkleCheer}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center gap-2 rounded-full bg-[#b85c5c] px-6 py-3 text-sm font-medium text-[#fffdf9] shadow-[0_8px_20px_-4px_rgba(184,92,92,0.42)] hover:bg-[#a64e4e] transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>
            {cheerCount === 0
              ? "Toss Birthday Confetti"
              : `More Sparkles (${cheerCount})`}
          </span>
        </motion.button>

        <a
          href="#cake"
          className="inline-flex items-center gap-2 rounded-full border border-[#dfd0c6] bg-[#fffdf9] px-6 py-3 text-sm font-medium text-[#4a3735] hover:bg-[#f7efe8] transition"
        >
          <span>Light the Candles</span>
          <ArrowDown className="w-4 h-4 text-[#b85c5c]" />
        </a>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-8 text-xs text-[#9b8682] hidden sm:block"
      >
        Psst — you can pop the floating balloons too.
      </motion.p>
    </section>
  );
}
