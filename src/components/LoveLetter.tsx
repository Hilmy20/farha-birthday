"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import { sound } from "@/lib/sound";

interface FloatingHeart {
  id: number;
  x: number;
  rotate: number;
  symbol: string;
}

const SYMBOLS = ["🤍", "✨", "🌷", "💛", "🎀"];

export function LoveLetter() {
  const [hugCount, setHugCount] = useState(0);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const nextIdRef = useRef(0);

  const handlePocketHug = () => {
    sound.playPop();
    setHugCount((c) => c + 1);

    const burst: FloatingHeart[] = Array.from({ length: 4 }).map((_, i) => {
      nextIdRef.current += 1;
      const seed = nextIdRef.current;
      return {
        id: seed,
        x: (i - 1.5) * 26 + ((seed * 7) % 15) - 7,
        rotate: ((seed * 11) % 30) - 15,
        symbol: SYMBOLS[seed % SYMBOLS.length],
      };
    });

    setHearts((prev) => [...prev, ...burst]);
    setTimeout(() => {
      const ids = new Set(burst.map((b) => b.id));
      setHearts((prev) => prev.filter((item) => !ids.has(item.id)));
    }, 1250);
  };

  return (
    <section className="py-16 sm:py-24 px-5">
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-10">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#b85c5c]">
            Final Note
          </span>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#2b2120]">
            A Little Letter for You
          </h2>
        </div>

        {/* Stationery Paper Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-2xl border border-[#e7d8cd] bg-[#fffdf9] px-7 py-10 sm:px-12 sm:py-14 shadow-[0_22px_50px_-20px_rgba(95,62,56,0.16)]"
        >
          {/* Decorative corner bookmark */}
          <div className="absolute -top-3 right-8 h-8 w-5 rounded-b-sm bg-[#d98a88] shadow-xs" />

          <div className="stationery-lines">
            <p className="font-hand text-3xl text-[#b85c5c] leading-[36px]">
              {BIRTHDAY_CONFIG.letter.salutation}
            </p>

            <div className="mt-5 space-y-5 text-[15px] sm:text-base text-[#443533] leading-[36px]">
              {BIRTHDAY_CONFIG.letter.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-2">
              <p className="text-sm text-[#6e5d5b] leading-[36px]">
                {BIRTHDAY_CONFIG.letter.closing}
              </p>
              <p className="font-hand text-3xl text-[#2b2120] leading-[36px]">
                {BIRTHDAY_CONFIG.senderName}
              </p>
            </div>
          </div>

          {/* Interactive Pocket Hug button */}
          <div className="mt-10 pt-8 border-t border-[#efe4dc] flex flex-col items-center text-center">
            <div className="relative">
              <div className="pointer-events-none absolute inset-x-0 -top-4 flex justify-center">
                <AnimatePresence>
                  {hearts.map((h) => (
                    <motion.span
                      key={h.id}
                      initial={{ opacity: 1, y: 0, x: h.x * 0.4, scale: 0.7 }}
                      animate={{
                        opacity: 0,
                        y: -85,
                        x: h.x,
                        rotate: h.rotate,
                        scale: 1.35,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.15, ease: "easeOut" }}
                      className="absolute text-xl"
                    >
                      {h.symbol}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              <motion.button
                type="button"
                onClick={handlePocketHug}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#f6e7e2] border border-[#e7c7be] px-6 py-3 text-sm font-medium text-[#8f4444] hover:bg-[#f2dcd5] transition cursor-pointer shadow-xs"
              >
                <Heart className="w-4 h-4 fill-[#c86d6d] text-[#c86d6d]" />
                <span>
                  {hugCount === 0
                    ? "Collect a Pocket Hug"
                    : `Pocket Hugs Collected: ${hugCount}`}
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
