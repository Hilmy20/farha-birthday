"use client";

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private melodyTimer: ReturnType<typeof setInterval> | null = null;
  private isPlayingMelody = false;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted() {
    return this.muted;
  }

  public setMuted(value: boolean) {
    this.muted = value;
    if (value) {
      this.stopMelody();
    }
  }

  private playTone(
    freq: number,
    duration = 0.28,
    volume = 0.06,
    type: OscillatorType = "sine",
    delay = 0
  ) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playPop() {
    this.playTone(523.25, 0.12, 0.05, "triangle");
    this.playTone(783.99, 0.16, 0.04, "sine", 0.04);
  }

  public playChime() {
    this.playTone(659.25, 0.3, 0.045, "sine", 0);
    this.playTone(783.99, 0.32, 0.045, "sine", 0.07);
    this.playTone(1046.5, 0.45, 0.05, "sine", 0.14);
  }

  public playCandleBlow() {
    this.playTone(440, 0.15, 0.035, "sine", 0);
    this.playTone(329.63, 0.22, 0.025, "triangle", 0.05);
  }

  public playCelebrate() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.42, 0.05, "sine", idx * 0.08);
    });
  }

  public playStamp() {
    this.playTone(220, 0.09, 0.06, "triangle", 0);
    this.playTone(587.33, 0.18, 0.04, "sine", 0.05);
  }

  public startMusicBox(): boolean {
    if (this.muted) return false;
    const ctx = this.getContext();
    if (!ctx) return false;

    if (this.isPlayingMelody) return true;
    this.isPlayingMelody = true;

    // Gentle Happy Birthday music-box notes in C major (frequencies in Hz)
    const sequence: Array<{ freq: number; delay: number }> = [
      { freq: 392.0, delay: 0 }, // G4
      { freq: 392.0, delay: 0.35 },
      { freq: 440.0, delay: 0.7 }, // A4
      { freq: 392.0, delay: 1.2 }, // G4
      { freq: 523.25, delay: 1.7 }, // C5
      { freq: 493.88, delay: 2.2 }, // B4

      { freq: 392.0, delay: 3.1 }, // G4
      { freq: 392.0, delay: 3.45 },
      { freq: 440.0, delay: 3.8 }, // A4
      { freq: 392.0, delay: 4.3 }, // G4
      { freq: 587.33, delay: 4.8 }, // D5
      { freq: 523.25, delay: 5.3 }, // C5

      { freq: 392.0, delay: 6.2 }, // G4
      { freq: 392.0, delay: 6.55 },
      { freq: 783.99, delay: 6.9 }, // G5
      { freq: 659.25, delay: 7.4 }, // E5
      { freq: 523.25, delay: 7.9 }, // C5
      { freq: 493.88, delay: 8.4 }, // B4
      { freq: 440.0, delay: 8.9 }, // A4

      { freq: 698.46, delay: 9.7 }, // F5
      { freq: 698.46, delay: 10.05 },
      { freq: 659.25, delay: 10.4 }, // E5
      { freq: 523.25, delay: 10.9 }, // C5
      { freq: 587.33, delay: 11.4 }, // D5
      { freq: 523.25, delay: 11.9 }, // C5
    ];

    const playLoop = () => {
      if (!this.isPlayingMelody || this.muted) return;
      sequence.forEach((n) => {
        this.playTone(n.freq, 0.52, 0.032, "sine", n.delay);
      });
    };

    playLoop();
    this.melodyTimer = setInterval(playLoop, 13400);
    return true;
  }

  public stopMelody() {
    this.isPlayingMelody = false;
    if (this.melodyTimer) {
      clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  public getIsPlayingMelody() {
    return this.isPlayingMelody;
  }
}

export const sound = new SoundEngine();
