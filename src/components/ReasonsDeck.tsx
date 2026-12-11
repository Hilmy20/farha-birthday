"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Shuffle } from "lucide-react";
import { BIRTHDAY_CONFIG, ReasonCard } from "@/config/birthday";
import { sound } from "@/lib/sound";

function CardDoodle({ type }: { type: ReasonCard["doodle"] }) {
  switch (type) {
    case "coffee":
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
          <path d="M8 14H24V22C24 26.4 20.4 29 16 29C11.6 29 8 26.4 8 22V14Z" fill="#fffdf9" stroke="#8a6d68" strokeWidth="1.6" />
          <path d="M24 16H26.5C28.2 16 29.5 17.3 29.5 19C29.5 20.7 28.2 22 26.5 22H24" stroke="#8a6d68" strokeWidth="1.6" />
          <path d="M13 9C13 7 15 6 15 4" stroke="#b85c5c" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M19 9C19 7 21 6 21 4" stroke="#b85c5c" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "moon":
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
          <path
            d="M23.5 23.5C18.5 23.5 14.5 19.5 14.5 14.5C14.5 11.7 15.8 9.2 17.8 7.6C12.7 8.1 8.8 12.4 8.8 17.6C8.8 23.1 13.3 27.6 18.8 27.6C23.1 27.6 26.8 24.8 28.1 21C26.7 22.5 25.2 23.5 23.5 23.5Z"
            fill="#f4d49c"
            stroke="#8a6d68"
            strokeWidth="1.5"
          />
          <circle cx="25" cy="11" r="1.5" fill="#d98a88" />
        </svg>
      );
    case "flower":
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="11" r="4.2" fill="#f3c6be" />
          <circle cx="24" cy="16" r="4.2" fill="#f3c6be" />
          <circle cx="22" cy="23" r="4.2" fill="#f3c6be" />
          <circle cx="14" cy="23" r="4.2" fill="#f3c6be" />
          <circle cx="12" cy="16" r="4.2" fill="#f3c6be" />
          <circle cx="18" cy="17.5" r="3.6" fill="#f4d49c" />
        </svg>
      );
    case "music":
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
          <path d="M14 25V11L26 8V22" stroke="#8a6d68" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11.5" cy="25.5" r="3" fill="#d98a88" />
          <circle cx="23.5" cy="22.5" r="3" fill="#d98a88" />
        </svg>
      );
    case "smile":
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="11" fill="#f9e6b3" stroke="#8a6d68" strokeWidth="1.5" />
          <circle cx="14.5" cy="16" r="1.4" fill="#4a3735" />
          <circle cx="21.5" cy="16" r="1.4" fill="#4a3735" />
          <path d="M14 20.5C15.2 22.5 20.8 22.5 22 20.5" stroke="#4a3735" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
          <path
            d="M18 6L20.5 15.5L30 18L20.5 20.5L18 30L15.5 20.5L6 18L15.5 15.5L18 6Z"
            fill="#f4d49c"
            stroke="#c78d62"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}

export function ReasonsDeck() {
  const [cards, setCards] = useState<ReasonCard[]>(BIRTHDAY_CONFIG.reasons);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = cards[index];

  const nextCard = () => {
    sound.playPop();
    setDirection(1);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    sound.playPop();
    setDirection(-1);
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const shuffleCards = () => {
    sound.playChime();
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setDirection(1);
    setIndex(0);
  };

  return (
    <section className="py-16 sm:py-24 px-5">
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#b85c5c]">
          Chapter Two
        </span>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#2b2120]">
          {BIRTHDAY_CONFIG.reasonsHeading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#6e5d5b] max-w-md mx-auto">
          {BIRTHDAY_CONFIG.reasonsSubheading}
        </p>

        {/* Interactive Card Stack */}
        <div className="relative mx-auto mt-10 h-[300px] sm:h-[290px] max-w-lg">
          {/* Decorative stacked background cards */}
          <div className="absolute inset-x-4 top-3 bottom-0 rounded-3xl border border-[#e8d9ce] bg-[#f7efe8] rotate-2" />
          <div className="absolute inset-x-2 top-1.5 bottom-0 rounded-3xl border border-[#e8d9ce] bg-[#fbf5f0] -rotate-1" />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 50, rotate: direction * 3, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -50, rotate: direction * -3, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) nextCard();
                else if (info.offset.x > 55) prevCard();
              }}
              onClick={nextCard}
              whileHover={{ y: -3 }}
              className="relative h-full w-full cursor-grab active:cursor-grabbing rounded-3xl border border-[#e3d2c6] bg-[#fffdf9] p-7 sm:p-9 shadow-[0_18px_40px_-15px_rgba(95,62,56,0.14)] flex flex-col justify-between text-left select-none"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ backgroundColor: current.accent }}
                  className="inline-block rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5c4744]"
                >
                  {current.tag}
                </span>

                <motion.div
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <CardDoodle type={current.doodle} />
                </motion.div>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#2b2120] leading-snug">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#665451] leading-relaxed">
                  {current.note}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-[#9c8783]">
                <span>Swipe or tap card for next</span>
                <span>
                  {index + 1} / {cards.length}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prevCard}
            aria-label="Previous note"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e2d2c8] bg-[#fffdf9] text-[#4a3735] hover:bg-[#f5ece4] transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={shuffleCards}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e2d2c8] bg-[#fffdf9] px-4 py-2 text-xs font-medium text-[#5c4744] hover:bg-[#f5ece4] transition cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5 text-[#b85c5c]" />
            <span>Shuffle Notes</span>
          </button>

          <button
            type="button"
            onClick={nextCard}
            aria-label="Next note"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e2d2c8] bg-[#fffdf9] text-[#4a3735] hover:bg-[#f5ece4] transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
