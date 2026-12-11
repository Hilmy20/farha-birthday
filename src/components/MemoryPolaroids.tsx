"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { BIRTHDAY_CONFIG, MemoryMoment } from "@/config/birthday";
import { sound } from "@/lib/sound";

function PolaroidScene({ type }: { type: MemoryMoment["illustration"] }) {
  switch (type) {
    case "cafe":
      return (
        <svg viewBox="0 0 240 200" className="w-full h-full">
          <rect width="240" height="200" fill="#f7ebe1" />
          <circle cx="190" cy="44" r="24" fill="#fbe2b4" opacity="0.65" />
          {/* Table */}
          <rect x="0" y="138" width="240" height="62" fill="#e9d2c0" />
          {/* Two cozy coffee cups */}
          <rect x="56" y="106" width="44" height="36" rx="8" fill="#fffdf9" stroke="#b99c92" strokeWidth="2" />
          <path d="M100 115H107C111 115 113 118 113 122C113 126 111 129 107 129H100" stroke="#b99c92" strokeWidth="2" fill="none" />
          <rect x="136" y="110" width="42" height="32" rx="8" fill="#f2d5cf" stroke="#b99c92" strokeWidth="2" />
          <path d="M178 118H184C188 118 190 121 190 124.5C190 128 188 131 184 131H178" stroke="#b99c92" strokeWidth="2" fill="none" />
          {/* Croissant */}
          <ellipse cx="120" cy="158" rx="22" ry="10" fill="#dfb181" stroke="#b38457" strokeWidth="1.5" />
          {/* Steam swirls */}
          <path d="M72 95 Q76 84 72 75" stroke="#c8a99e" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M84 97 Q88 86 84 77" stroke="#c8a99e" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M156 99 Q160 88 156 80" stroke="#c8a99e" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "sunset":
      return (
        <svg viewBox="0 0 240 200" className="w-full h-full">
          <defs>
            <linearGradient id="sunsetGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5d5c8" />
              <stop offset="65%" stopColor="#fbe8c8" />
              <stop offset="100%" stopColor="#e8efe4" />
            </linearGradient>
          </defs>
          <rect width="240" height="200" fill="url(#sunsetGrad)" />
          <circle cx="120" cy="112" r="32" fill="#f4b08c" opacity="0.85" />
          {/* Soft clouds */}
          <ellipse cx="64" cy="54" rx="28" ry="10" fill="#fffaf4" opacity="0.7" />
          <ellipse cx="175" cy="70" rx="30" ry="11" fill="#fffaf4" opacity="0.7" />
          {/* Rolling hills */}
          <path d="M0 142 Q65 118 130 144 T240 135 L240 200 L0 200 Z" fill="#a9bfa9" />
          <path d="M0 162 Q90 142 180 164 T240 158 L240 200 L0 200 Z" fill="#89a48c" />
        </svg>
      );
    case "rain":
      return (
        <svg viewBox="0 0 240 200" className="w-full h-full">
          <rect width="240" height="200" fill="#dfe8ed" />
          {/* Window frame */}
          <rect x="26" y="18" width="188" height="164" rx="10" fill="#cfe0e8" stroke="#fffdf9" strokeWidth="6" />
          <line x1="120" y1="18" x2="120" y2="182" stroke="#fffdf9" strokeWidth="4" />
          <line x1="26" y1="100" x2="214" y2="100" stroke="#fffdf9" strokeWidth="4" />
          {/* Raindrops */}
          <line x1="56" y1="40" x2="50" y2="56" stroke="#8fb0c2" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="88" y1="54" x2="82" y2="70" stroke="#8fb0c2" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="154" y1="36" x2="148" y2="52" stroke="#8fb0c2" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="184" y1="68" x2="178" y2="84" stroke="#8fb0c2" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="68" y1="122" x2="62" y2="138" stroke="#8fb0c2" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="165" y1="125" x2="159" y2="141" stroke="#8fb0c2" strokeWidth="2.2" strokeLinecap="round" />
          {/* Little potted plant on sill */}
          <path d="M104 166H136L132 184H108L104 166Z" fill="#d98a88" />
          <ellipse cx="115" cy="156" rx="8" ry="12" transform="rotate(-22 115 156)" fill="#8aa88e" />
          <ellipse cx="126" cy="156" rx="8" ry="12" transform="rotate(22 126 156)" fill="#77967b" />
        </svg>
      );
    case "nightwalk":
      return (
        <svg viewBox="0 0 240 200" className="w-full h-full">
          <rect width="240" height="200" fill="#2e3148" />
          {/* Crescent moon */}
          <path
            d="M174 52C164 52 156 44 156 34C156 29 158 24.5 161.5 21.5C152 22.5 144.5 30.5 144.5 40.3C144.5 50.8 153 59.3 163.5 59.3C171.5 59.3 178.3 54.3 181 47.2C178.9 50.1 176.6 52 174 52Z"
            fill="#f7dfae"
          />
          {/* Twinkling stars */}
          <circle cx="48" cy="40" r="2" fill="#fff4d6" />
          <circle cx="94" cy="28" r="1.6" fill="#fff4d6" />
          <circle cx="115" cy="64" r="2.2" fill="#f3c6be" />
          <circle cx="64" cy="84" r="1.5" fill="#fff4d6" />
          <circle cx="198" cy="86" r="1.8" fill="#fff4d6" />
          {/* Warm streetlamp glow */}
          <circle cx="78" cy="112" r="26" fill="#f4cb87" opacity="0.22" />
          <circle cx="78" cy="112" r="6" fill="#fbe5b4" />
          <rect x="76.5" y="118" width="3" height="62" fill="#4f5475" />
          {/* Cozy rooftops */}
          <path d="M0 156 L55 128 L112 158 L165 134 L240 162 L240 200 L0 200 Z" fill="#212336" />
        </svg>
      );
  }
}

interface FloatingReaction {
  id: number;
  emoji: string;
  x: number;
}

export function MemoryPolaroids() {
  const [reactions, setReactions] = useState<Record<string, FloatingReaction[]>>({});
  const [activeMoment, setActiveMoment] = useState<MemoryMoment | null>(null);
  const nextIdRef = useRef(0);

  const addReaction = (moment: MemoryMoment) => {
    sound.playPop();
    nextIdRef.current += 1;
    const id = nextIdRef.current;
    const offset = ((id * 17) % 50) - 25;

    setReactions((prev) => ({
      ...prev,
      [moment.id]: [...(prev[moment.id] || []), { id, emoji: moment.sticker, x: offset }],
    }));

    setTimeout(() => {
      setReactions((prev) => ({
        ...prev,
        [moment.id]: (prev[moment.id] || []).filter((r) => r.id !== id),
      }));
    }, 1100);
  };

  return (
    <section className="py-16 sm:py-24 px-5">
      <div className="mx-auto max-w-5xl text-center">
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#b85c5c]">
          Chapter Three
        </span>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#2b2120]">
          {BIRTHDAY_CONFIG.momentsHeading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#6e5d5b] max-w-md mx-auto">
          {BIRTHDAY_CONFIG.momentsSubheading}
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-6">
          {BIRTHDAY_CONFIG.moments.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 24, rotate: moment.tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: moment.tilt }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{
                rotate: 0,
                y: -8,
                scale: 1.03,
                transition: { type: "spring", stiffness: 280, damping: 18 },
              }}
              whileTap={{ scale: 0.97 }}
              onClick={() => addReaction(moment)}
              className="group relative cursor-pointer select-none rounded-sm bg-[#fffdf9] p-3.5 pb-6 shadow-[0_14px_32px_-12px_rgba(70,45,40,0.2)] border border-[#eadfd7]"
            >
              {/* Washi Tape */}
              <div
                style={{ backgroundColor: moment.tapeColor }}
                className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-20 opacity-85 shadow-xs -rotate-2"
              />

              {/* Floating sticker pops */}
              <div className="pointer-events-none absolute inset-x-0 top-10 flex justify-center z-20">
                <AnimatePresence>
                  {(reactions[moment.id] || []).map((r) => (
                    <motion.span
                      key={r.id}
                      initial={{ opacity: 1, y: 10, x: r.x, scale: 0.7 }}
                      animate={{ opacity: 0, y: -56, x: r.x, scale: 1.45 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.95, ease: "easeOut" }}
                      className="absolute text-2xl"
                    >
                      {r.emoji}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

              {/* Photo / Illustrated Scene */}
              <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#f5ebe2] border border-[#eee3db]">
                {moment.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={moment.imageSrc}
                    alt={moment.caption}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <PolaroidScene type={moment.illustration} />
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    sound.playPop();
                    setActiveMoment(moment);
                  }}
                  aria-label={`View ${moment.caption} larger`}
                  title="Zoom in"
                  className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#fffdf9]/85 text-[#4a3735] opacity-85 sm:opacity-0 sm:group-hover:opacity-100 shadow-xs backdrop-blur-xs transition hover:bg-[#fffdf9] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Caption */}
              <div className="mt-4 text-left px-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-hand text-2xl text-[#2b2120] leading-none">
                    {moment.caption}
                  </p>
                  <span className="text-sm opacity-70 group-hover:opacity-100 transition">
                    {moment.sticker}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-[#b85c5c]">
                  {moment.dateLabel}
                </p>
                <p className="mt-1.5 text-xs text-[#6e5d5b] leading-relaxed">
                  {moment.subnote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for zoomed Polaroid */}
      <AnimatePresence>
        {activeMoment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMoment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b2120]/60 backdrop-blur-sm p-5"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-sm bg-[#fffdf9] p-4 pb-7 shadow-2xl border border-[#eadfd7]"
            >
              <button
                type="button"
                onClick={() => setActiveMoment(null)}
                aria-label="Close gallery preview"
                className="absolute -top-3.5 -right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#2b2120] text-[#fffdf9] shadow-md hover:bg-[#463634] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="max-h-[65vh] w-full overflow-hidden rounded-[2px] bg-[#f5ebe2]">
                {activeMoment.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeMoment.imageSrc}
                    alt={activeMoment.caption}
                    className="max-h-[65vh] w-full object-contain mx-auto"
                  />
                ) : (
                  <PolaroidScene type={activeMoment.illustration} />
                )}
              </div>

              <div className="mt-4 px-1 text-left">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-hand text-3xl text-[#2b2120] leading-none">
                    {activeMoment.caption}
                  </p>
                  <span className="text-lg">{activeMoment.sticker}</span>
                </div>
                <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-[#b85c5c]">
                  {activeMoment.dateLabel}
                </p>
                <p className="mt-1.5 text-sm text-[#6e5d5b] leading-relaxed">
                  {activeMoment.subnote}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
