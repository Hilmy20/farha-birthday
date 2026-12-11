"use client";

import { useState } from "react";
import { Music, Volume2, VolumeX, Mail } from "lucide-react";
import { sound } from "@/lib/sound";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

interface TopBarProps {
  onReplayEnvelope: () => void;
}

export function TopBar({ onReplayEnvelope }: TopBarProps) {
  const [melodyOn, setMelodyOn] = useState(false);
  const [muted, setMuted] = useState(false);

  const toggleMelody = () => {
    if (melodyOn) {
      sound.stopMelody();
      setMelodyOn(false);
    } else {
      if (muted) {
        sound.setMuted(false);
        setMuted(false);
      }
      const started = sound.startMusicBox();
      setMelodyOn(started);
    }
  };

  const toggleMute = () => {
    const next = !muted;
    sound.setMuted(next);
    setMuted(next);
    if (next) {
      setMelodyOn(false);
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 rounded-full border border-[#e7d8cd]/90 bg-[#fffdf9]/85 px-4 py-2 shadow-[0_8px_24px_-8px_rgba(90,56,50,0.14)] backdrop-blur-md">
        <span className="font-serif italic text-base sm:text-lg text-[#2b2120] pl-1 pr-2">
          For {BIRTHDAY_CONFIG.recipientName}
        </span>

        <div className="h-4 w-px bg-[#e7d8cd]" />

        <button
          type="button"
          onClick={toggleMelody}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
            melodyOn
              ? "bg-[#b85c5c] text-[#fffdf9]"
              : "bg-[#f6ede5] text-[#5c4744] hover:bg-[#eee0d5]"
          }`}
        >
          <Music className={`w-3.5 h-3.5 ${melodyOn ? "animate-pulse" : ""}`} />
          <span className="hidden sm:inline">
            {melodyOn ? "Music Box On" : "Play Music Box"}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
          title={muted ? "Unmute sounds" : "Mute sounds"}
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#6e5d5b] hover:bg-[#f6ede5] transition cursor-pointer"
        >
          {muted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            sound.stopMelody();
            setMelodyOn(false);
            onReplayEnvelope();
          }}
          title="Replay envelope intro"
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-[#6e5d5b] hover:bg-[#f6ede5] transition cursor-pointer"
        >
          <Mail className="w-3.5 h-3.5 text-[#b85c5c]" />
          <span className="hidden sm:inline">Envelope</span>
        </button>
      </div>
    </header>
  );
}
