"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { FloatingDoodles } from "@/components/FloatingDoodles";
import { TopBar } from "@/components/TopBar";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveCake } from "@/components/InteractiveCake";
import { ReasonsDeck } from "@/components/ReasonsDeck";
import { MemoryPolaroids } from "@/components/MemoryPolaroids";
import { LoveLetter } from "@/components/LoveLetter";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

export default function HomePage() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen w-full flex-1">
      <AnimatePresence mode="wait">
        {!opened ? (
          <EnvelopeIntro key="envelope" onOpen={() => setOpened(true)} />
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <TopBar onReplayEnvelope={() => setOpened(false)} />
            <FloatingDoodles />

            <HeroSection />
            <InteractiveCake />
            <ReasonsDeck />
            <MemoryPolaroids />
            <LoveLetter />

            <footer className="pb-14 pt-6 text-center text-xs text-[#9c8783] px-5">
              <p>
                Made with warmth for {BIRTHDAY_CONFIG.recipientName}&apos;s birthday.
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
