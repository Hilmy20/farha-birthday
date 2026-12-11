"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { sound } from "@/lib/sound";

interface EnvelopeIntroProps {
  onOpen: () => void;
}

export function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const [stage, setStage] = useState<"idle" | "opening" | "leaving">("idle");

  const handleBreakSeal = () => {
    if (stage !== "idle") return;
    setStage("opening");
    sound.playChime();

    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.55 },
      colors: ["#d98a88", "#e8c5b8", "#d4a373", "#a3b8a8", "#f7e3de"],
    });

    setTimeout(() => {
      setStage("leaving");
    }, 950);

    setTimeout(() => {
      onOpen();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.65, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-5 py-10 bg-[#fbf8f3] paper-texture overflow-hidden"
    >
      {/* Subtle floating ambient stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { top: "14%", left: "16%", delay: 0 },
          { top: "22%", left: "82%", delay: 0.8 },
          { top: "74%", left: "14%", delay: 1.4 },
          { top: "78%", left: "84%", delay: 0.4 },
          { top: "45%", left: "8%", delay: 1.1 },
          { top: "48%", left: "90%", delay: 1.7 },
        ].map((star, idx) => (
          <motion.div
            key={idx}
            animate={{
              y: [0, -10, 0],
              opacity: [0.35, 0.85, 0.35],
              rotate: [0, 12, 0],
            }}
            transition={{
              duration: 4 + idx * 0.4,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
            style={{ top: star.top, left: star.left }}
            className="absolute text-[#d4a373]"
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
        ))}
      </div>

      {/* Top small caption */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-8 text-xs tracking-[0.26em] uppercase text-[#8f7875] font-medium text-center"
      >
        {BIRTHDAY_CONFIG.envelopePrompt}
      </motion.p>

      {/* Envelope Wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={
          stage === "leaving"
            ? { opacity: 0, y: -30, scale: 1.05 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[420px]"
      >
        {/* Cute peeking bunny sticker on top-right of envelope */}
        <motion.div
          animate={{
            y: stage === "idle" ? [0, -4, 0] : -14,
            rotate: stage === "idle" ? [-3, 3, -3] : 8,
          }}
          transition={{
            duration: 3.2,
            repeat: stage === "idle" ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="absolute -top-9 right-6 z-10 pointer-events-none select-none"
        >
          <svg
            width="64"
            height="58"
            viewBox="0 0 64 58"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left ear */}
            <ellipse
              cx="23"
              cy="17"
              rx="6"
              ry="14"
              transform="rotate(-10 23 17)"
              fill="#fffdf9"
              stroke="#c9b4ae"
              strokeWidth="1.6"
            />
            <ellipse
              cx="23"
              cy="17"
              rx="3"
              ry="9"
              transform="rotate(-10 23 17)"
              fill="#f5d5cf"
            />
            {/* Right ear */}
            <ellipse
              cx="41"
              cy="17"
              rx="6"
              ry="14"
              transform="rotate(10 41 17)"
              fill="#fffdf9"
              stroke="#c9b4ae"
              strokeWidth="1.6"
            />
            <ellipse
              cx="41"
              cy="17"
              rx="3"
              ry="9"
              transform="rotate(10 41 17)"
              fill="#f5d5cf"
            />
            {/* Head */}
            <circle
              cx="32"
              cy="37"
              r="18"
              fill="#fffdf9"
              stroke="#c9b4ae"
              strokeWidth="1.6"
            />
            {/* Cheeks */}
            <ellipse cx="22" cy="40" rx="3.4" ry="2" fill="#f3c6be" />
            <ellipse cx="42" cy="40" rx="3.4" ry="2" fill="#f3c6be" />
            {/* Eyes */}
            <circle cx="26" cy="36" r="1.9" fill="#3a2d2b" />
            <circle cx="38" cy="36" r="1.9" fill="#3a2d2b" />
            {/* Smile */}
            <path
              d="M29.5 40.5C30.3 41.7 31.3 41.7 32 40.5C32.7 41.7 33.7 41.7 34.5 40.5"
              stroke="#3a2d2b"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Tiny heart */}
            <path
              d="M52 24C52 22.4 53.3 21.3 54.6 21.3C55.4 21.3 56.1 21.8 56.5 22.4C56.9 21.8 57.6 21.3 58.4 21.3C59.7 21.3 61 22.4 61 24C61 26.2 56.5 28.8 56.5 28.8C56.5 28.8 52 26.2 52 24Z"
              fill="#d98a88"
            />
          </svg>
        </motion.div>

        {/* Envelope Card */}
        <div
          onClick={handleBreakSeal}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleBreakSeal();
          }}
          aria-label="Open birthday envelope"
          className="group relative cursor-pointer select-none rounded-2xl bg-[#f5ece3] border border-[#e3d3c6] shadow-[0_22px_50px_-15px_rgba(95,62,56,0.18)] aspect-[1.48/1] overflow-visible"
        >
          {/* Letter rising out inside when opening */}
          <AnimatePresence>
            {stage !== "idle" && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: -64, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-6 top-5 bottom-8 z-10 rounded-xl bg-[#fffdf9] border border-[#eadfd5] shadow-md flex flex-col items-center justify-center px-6 text-center"
              >
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#b85c5c] mb-1">
                  {BIRTHDAY_CONFIG.editionLabel}
                </span>
                <p className="font-serif text-3xl italic text-[#2b2120]">
                  Happy Birthday, {BIRTHDAY_CONFIG.recipientName}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Flap */}
          <motion.div
            animate={
              stage === "idle"
                ? { rotateX: 0 }
                : { rotateX: 165, zIndex: 5 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
            className="absolute inset-x-0 top-0 h-[56%] z-20 pointer-events-none"
          >
            <svg
              viewBox="0 0 420 160"
              className="w-full h-full drop-shadow-[0_4px_6px_rgba(95,62,56,0.08)]"
              preserveAspectRatio="none"
            >
              <path
                d="M0,12 Q0,0 12,0 L408,0 Q420,0 420,12 L222,146 Q210,154 198,146 Z"
                fill="#efe3d7"
                stroke="#e0cfc0"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Bottom Envelope Pocket */}
          <div className="absolute inset-0 z-20 rounded-2xl overflow-hidden pointer-events-none">
            <svg
              viewBox="0 0 420 284"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              {/* Left & Right folds */}
              <path d="M0,0 L195,142 L0,284 Z" fill="#f7efe6" opacity="0.7" />
              <path d="M420,0 L225,142 L420,284 Z" fill="#f2e6da" opacity="0.7" />
              {/* Bottom fold */}
              <path
                d="M0,284 L196,138 Q210,128 224,138 L420,284 Z"
                fill="#faf4ec"
                stroke="#e4d5c8"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* Postage Stamp top-left */}
          <div className="absolute top-4 left-4 z-30 pointer-events-none">
            <div className="w-12 h-14 bg-[#fffdf9] border border-dashed border-[#d8c3b8] rounded-sm p-1 flex flex-col items-center justify-center shadow-xs -rotate-3">
              <span className="text-[14px]">🌷</span>
              <span className="text-[8px] font-semibold tracking-wider text-[#b85c5c] uppercase mt-0.5">
                Special
              </span>
            </div>
          </div>

          {/* Address Label */}
          <div className="absolute bottom-6 inset-x-0 z-30 flex flex-col items-center pointer-events-none">
            <span className="font-hand text-2xl sm:text-3xl text-[#4b3835]">
              For {BIRTHDAY_CONFIG.recipientName}
            </span>
          </div>

          {/* Wax Seal */}
          <motion.div
            animate={
              stage === "idle"
                ? { scale: [1, 1.04, 1] }
                : { scale: 0, opacity: 0, rotate: 25 }
            }
            transition={
              stage === "idle"
                ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.35 }
            }
            whileHover={{ scale: 1.12, rotate: -6 }}
            whileTap={{ scale: 0.92 }}
            className="absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2 z-30"
          >
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#c96e6b] via-[#b85c5c] to-[#984444] shadow-[0_6px_16px_rgba(140,62,62,0.38)] flex items-center justify-center border-2 border-[#dca09d]/40">
              <div className="w-12 h-12 rounded-full border border-[#f5d5cf]/40 flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="#fff3ef"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Open CTA button */}
      <motion.button
        type="button"
        onClick={handleBreakSeal}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#2b2120] px-6 py-3 text-sm font-medium text-[#fbf8f3] shadow-md transition hover:bg-[#3f312f] cursor-pointer"
      >
        <span>Break the seal &amp; open</span>
        <Sparkles className="w-4 h-4 text-[#e8c5b8]" />
      </motion.button>
    </motion.div>
  );
}
