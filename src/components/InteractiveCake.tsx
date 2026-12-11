"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Wind, RotateCcw, Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { sound } from "@/lib/sound";

const CANDLES = [
  { id: 0, x: 96, color: "#e8a598", stripe: "#f9dcd6", height: 42 },
  { id: 1, x: 128, color: "#c5d6c7", stripe: "#eaf2eb", height: 48 },
  { id: 2, x: 160, color: "#ebd1b3", stripe: "#faf0e4", height: 52 },
  { id: 3, x: 192, color: "#dfc6d5", stripe: "#f4eaf0", height: 48 },
  { id: 4, x: 224, color: "#d98a88", stripe: "#f5d5cf", height: 42 },
];

export function InteractiveCake() {
  const [litCandles, setLitCandles] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
  ]);
  const [celebrated, setCelebrated] = useState(false);

  const allOut = litCandles.every((lit) => !lit);

  const triggerWishCelebration = () => {
    if (celebrated) return;
    setCelebrated(true);
    sound.playCelebrate();
    confetti({
      particleCount: 90,
      spread: 95,
      origin: { y: 0.6 },
      colors: ["#d98a88", "#e8c5b8", "#c5d6c7", "#ebd1b3", "#fffdf9"],
    });
  };

  const blowCandle = (idx: number) => {
    if (!litCandles[idx]) return;
    sound.playCandleBlow();
    const next = [...litCandles];
    next[idx] = false;
    setLitCandles(next);

    if (next.every((lit) => !lit)) {
      setTimeout(triggerWishCelebration, 320);
    }
  };

  const blowAllCandles = () => {
    if (allOut) return;
    CANDLES.forEach((_, idx) => {
      if (litCandles[idx]) {
        setTimeout(() => {
          sound.playCandleBlow();
          setLitCandles((prev) => {
            const copy = [...prev];
            copy[idx] = false;
            if (copy.every((l) => !l)) {
              setTimeout(triggerWishCelebration, 260);
            }
            return copy;
          });
        }, idx * 130);
      }
    });
  };

  const relightAll = () => {
    sound.playPop();
    setLitCandles([true, true, true, true, true]);
    setCelebrated(false);
  };

  const remaining = litCandles.filter(Boolean).length;

  return (
    <section id="cake" className="relative py-20 sm:py-28 px-5">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#eadbd0] bg-[#fffdf9]/90 p-7 sm:p-12 shadow-[0_20px_55px_-20px_rgba(95,62,56,0.12)] text-center">
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#b85c5c]">
          Chapter One
        </span>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#2b2120]">
          {BIRTHDAY_CONFIG.cake.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#6e5d5b] max-w-md mx-auto">
          {BIRTHDAY_CONFIG.cake.subheading}
        </p>

        {/* Cute Interactive SVG Cake */}
        <div className="relative mx-auto mt-8 mb-4 w-full max-w-[330px] select-none">
          <svg
            viewBox="0 0 320 260"
            className="w-full h-auto overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cake stand */}
            <ellipse cx="160" cy="235" rx="115" ry="14" fill="#eadbd0" />
            <rect x="145" y="212" width="30" height="22" rx="4" fill="#e0cdbf" />
            <ellipse cx="160" cy="212" rx="122" ry="14" fill="#f5ebe2" stroke="#dfcec1" strokeWidth="1.5" />

            {/* Bottom Cake Tier */}
            <rect
              x="64"
              y="148"
              width="192"
              height="62"
              rx="18"
              fill="#f8e3dc"
              stroke="#e4c3b9"
              strokeWidth="1.5"
            />
            {/* Bottom frosting drips */}
            <path
              d="M64 162 Q82 178 100 162 Q118 179 136 163 Q154 178 172 162 Q190 179 208 163 Q228 178 256 162 L256 154 Q256 148 248 148 L72 148 Q64 148 64 154 Z"
              fill="#fffaf4"
            />

            {/* Top Cake Tier */}
            <rect
              x="84"
              y="98"
              width="152"
              height="52"
              rx="16"
              fill="#f4d4ce"
              stroke="#dfb3ab"
              strokeWidth="1.5"
            />
            {/* Top frosting drips */}
            <path
              d="M84 114 Q102 128 120 113 Q138 128 156 113 Q174 128 192 113 Q210 128 236 113 L236 104 Q236 98 228 98 L92 98 Q84 98 84 104 Z"
              fill="#fffdf9"
            />

            {/* Cute little kawaii face on the cake! */}
            <circle cx="144" cy="182" r="2.6" fill="#4a3735" />
            <circle cx="176" cy="182" r="2.6" fill="#4a3735" />
            <ellipse cx="137" cy="186" rx="4" ry="2.2" fill="#e89d98" opacity="0.65" />
            <ellipse cx="183" cy="186" rx="4" ry="2.2" fill="#e89d98" opacity="0.65" />
            <path
              d="M155 185 Q160 191 165 185"
              stroke="#4a3735"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Cute sprinkles */}
            <circle cx="105" cy="107" r="2.2" fill="#d98a88" />
            <circle cx="132" cy="105" r="2.2" fill="#a3b8a8" />
            <circle cx="164" cy="108" r="2.2" fill="#d4a373" />
            <circle cx="195" cy="105" r="2.2" fill="#d98a88" />
            <circle cx="218" cy="107" r="2.2" fill="#a3b8a8" />

            {/* Candles */}
            {CANDLES.map((candle, idx) => {
              const isLit = litCandles[idx];
              const topY = 98 - candle.height;

              return (
                <g
                  key={candle.id}
                  onClick={() => blowCandle(idx)}
                  className="cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") blowCandle(idx);
                  }}
                >
                  {/* Invisible wider hit target */}
                  <rect
                    x={candle.x - 14}
                    y={topY - 34}
                    width="28"
                    height={candle.height + 38}
                    fill="transparent"
                  />

                  {/* Candle stick */}
                  <rect
                    x={candle.x - 6}
                    y={topY}
                    width="12"
                    height={candle.height}
                    rx="4"
                    fill={candle.color}
                  />
                  {/* Diagonal decorative stripe */}
                  <line
                    x1={candle.x - 4}
                    y1={topY + 10}
                    x2={candle.x + 4}
                    y2={topY + 18}
                    stroke={candle.stripe}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={candle.x - 4}
                    y1={topY + 24}
                    x2={candle.x + 4}
                    y2={topY + 32}
                    stroke={candle.stripe}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Wick */}
                  <line
                    x1={candle.x}
                    y1={topY}
                    x2={candle.x}
                    y2={topY - 6}
                    stroke="#5a4542"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Flame */}
                  <AnimatePresence>
                    {isLit && (
                      <motion.g
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: [1, 1.08, 0.96, 1.05, 1],
                          rotate: [-3, 4, -2, 3, -3],
                          opacity: 1,
                        }}
                        exit={{ scale: 0, opacity: 0, y: -6 }}
                        transition={{
                          duration: 1.4 + idx * 0.15,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        style={{ transformOrigin: `${candle.x}px ${topY - 7}px` }}
                      >
                        {/* Warm glow */}
                        <circle
                          cx={candle.x}
                          cy={topY - 15}
                          r="13"
                          fill="#f7c873"
                          opacity="0.28"
                        />
                        {/* Outer flame */}
                        <path
                          d={`M${candle.x} ${topY - 26} C${candle.x + 7} ${topY - 17} ${candle.x + 6} ${topY - 8} ${candle.x} ${topY - 7} C${candle.x - 6} ${topY - 8} ${candle.x - 7} ${topY - 17} ${candle.x} ${topY - 26} Z`}
                          fill="#f4a261"
                        />
                        {/* Inner flame */}
                        <path
                          d={`M${candle.x} ${topY - 20} C${candle.x + 3.5} ${topY - 14} ${candle.x + 3} ${topY - 9} ${candle.x} ${topY - 8} C${candle.x - 3} ${topY - 9} ${candle.x - 3.5} ${topY - 14} ${candle.x} ${topY - 20} Z`}
                          fill="#ffe8a3"
                        />
                      </motion.g>
                    )}
                  </AnimatePresence>

                  {/* Smoke puff when blown out */}
                  <AnimatePresence>
                    {!isLit && (
                      <motion.g
                        initial={{ opacity: 0.75, y: 0, scale: 0.6 }}
                        animate={{ opacity: 0, y: -26, scale: 1.4 }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                      >
                        <circle cx={candle.x} cy={topY - 12} r="4" fill="#c7b9b5" />
                        <circle cx={candle.x + 3} cy={topY - 19} r="3" fill="#d8ccc8" />
                      </motion.g>
                    )}
                  </AnimatePresence>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Status & Controls */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          {!allOut ? (
            <motion.button
              type="button"
              onClick={blowAllCandles}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#2b2120] px-6 py-3 text-sm font-medium text-[#fbf8f3] shadow-md hover:bg-[#413230] transition cursor-pointer"
            >
              <Wind className="w-4 h-4 text-[#e8c5b8]" />
              <span>
                Blow Out {remaining === 5 ? "All Candles" : `Remaining (${remaining})`}
              </span>
            </motion.button>
          ) : (
            <motion.button
              type="button"
              onClick={relightAll}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#decbc0] bg-[#fbf8f3] px-5 py-2.5 text-sm font-medium text-[#5c4744] hover:bg-[#f4eae2] transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#b85c5c]" />
              <span>Relight Candles</span>
            </motion.button>
          )}
        </div>

        {/* Revealed Wish Card */}
        <AnimatePresence>
          {allOut && (
            <motion.div
              initial={{ opacity: 0, y: 18, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-8 rounded-2xl border border-[#ead4cb] bg-[#fbf5f0] px-6 py-6 text-center">
                <div className="mx-auto mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f4ddd6] text-[#b85c5c]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-2xl italic text-[#2b2120]">
                  {BIRTHDAY_CONFIG.cake.wishUnlockedTitle}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#6e5d5b] max-w-lg mx-auto leading-relaxed">
                  {BIRTHDAY_CONFIG.cake.wishUnlockedMessage}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
