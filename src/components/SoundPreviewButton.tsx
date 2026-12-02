"use client";

import { useEffect, useRef, useState } from "react";
import { InstrumentCategory } from "@/types/instrument";

interface SoundPreviewButtonProps {
  category: InstrumentCategory;
  className?: string;
}

function playCategorySynth(
  ctx: AudioContext,
  category: InstrumentCategory
): void {
  const now = ctx.currentTime;

  if (category === "guitarras") {
    // Acorde cálido de guitarra (Mi mayor: E3, B3, E4, G#4) rasgueado
    const freqs = [164.81, 246.94, 329.63, 415.3];
    freqs.forEach((freq, idx) => {
      const start = now + idx * 0.045;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, start);
      filter.frequency.exponentialRampToValueAtTime(550, start + 0.9);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.95);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 1.0);
    });
    return;
  }

  if (category === "bajos") {
    // Línea grave de bajo eléctrico (E1 -> G1 -> A1)
    const notes = [
      { freq: 41.2, offset: 0, dur: 0.32 },
      { freq: 49.0, offset: 0.28, dur: 0.28 },
      { freq: 55.0, offset: 0.54, dur: 0.45 },
    ];
    notes.forEach(({ freq, offset, dur }) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq * 2, start);
      sub.type = "sine";
      sub.frequency.setValueAtTime(freq, start);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, start);
      filter.frequency.exponentialRampToValueAtTime(140, start + dur);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.24, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      sub.start(start);
      osc.stop(start + dur + 0.05);
      sub.stop(start + dur + 0.05);
    });
    return;
  }

  if (category === "teclados") {
    // Acorde analógico envolvente (Cmaj9)
    const freqs = [261.63, 329.63, 392.0, 493.88, 587.33];
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(500, now);
      filter.frequency.linearRampToValueAtTime(2400, now + 0.35);
      filter.frequency.exponentialRampToValueAtTime(650, now + 1.05);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.1);
    });
    return;
  }

  if (category === "vientos") {
    // Trompeta Bb expresiva (fanfarria breve F4 -> A4 -> C5 con brillo metálico y vibrato)
    const notes = [
      { freq: 349.23, offset: 0, dur: 0.28 },
      { freq: 440.0, offset: 0.25, dur: 0.28 },
      { freq: 523.25, offset: 0.5, dur: 0.52 },
    ];
    notes.forEach(({ freq, offset, dur }) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, start);

      lfo.type = "sine";
      lfo.frequency.setValueAtTime(5.5, start);
      lfoGain.gain.setValueAtTime(4.5, start);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, start);
      filter.frequency.exponentialRampToValueAtTime(2400, start + 0.12);
      filter.Q.setValueAtTime(1.4, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      lfo.start(start);
      osc.start(start);
      lfo.stop(start + dur + 0.05);
      osc.stop(start + dur + 0.05);
    });
    return;
  }

  if (category === "cuerdas") {
    // Violín acústico con ataque de arco sostenido y vibrato cálido (G4 -> D5)
    const notes = [
      { freq: 392.0, offset: 0, dur: 0.52 },
      { freq: 587.33, offset: 0.42, dur: 0.62 },
    ];
    notes.forEach(({ freq, offset, dur }) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, start);
      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, start);

      lfo.type = "sine";
      lfo.frequency.setValueAtTime(5.8, start);
      lfoGain.gain.setValueAtTime(3.2, start);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1850, start);
      filter.Q.setValueAtTime(1.2, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(filter);
      harmonic.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      lfo.start(start);
      osc.start(start);
      harmonic.start(start);
      lfo.stop(start + dur + 0.05);
      osc.stop(start + dur + 0.05);
      harmonic.stop(start + dur + 0.05);
    });
    return;
  }

  // Percusión: bombo + caja sintetizada
  const kickOsc = ctx.createOscillator();
  const kickGain = ctx.createGain();
  kickOsc.type = "sine";
  kickOsc.frequency.setValueAtTime(140, now);
  kickOsc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
  kickGain.gain.setValueAtTime(0.45, now);
  kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
  kickOsc.connect(kickGain);
  kickGain.connect(ctx.destination);
  kickOsc.start(now);
  kickOsc.stop(now + 0.35);

  const bufferSize = Math.floor(ctx.sampleRate * 0.2);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  const snareStart = now + 0.26;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const snareFilter = ctx.createBiquadFilter();
  snareFilter.type = "highpass";
  snareFilter.frequency.setValueAtTime(900, snareStart);

  const snareGain = ctx.createGain();
  snareGain.gain.setValueAtTime(0.28, snareStart);
  snareGain.gain.exponentialRampToValueAtTime(0.001, snareStart + 0.2);

  noise.connect(snareFilter);
  snareFilter.connect(snareGain);
  snareGain.connect(ctx.destination);
  noise.start(snareStart);
  noise.stop(snareStart + 0.22);
}

export function SoundPreviewButton({
  category,
  className = "",
}: SoundPreviewButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  async function handlePlay() {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    if (audioCtxRef.current.state === "suspended") {
      await audioCtxRef.current.resume();
    }

    playCategorySynth(audioCtxRef.current, category);
    setIsPlaying(true);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setIsPlaying(false);
    }, 1050);
  }

  return (
    <button
      type="button"
      onClick={handlePlay}
      className={`inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#c0c0c0]/60 bg-[#fafafa] px-3.5 py-3 text-xs font-sans font-medium text-[#0e0e0e] transition hover:border-[#f04e23] hover:bg-[#fafafa]/90 ${className}`}
    >
      <svg
        className="h-4 w-4 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"
        />
      </svg>
      <span>{isPlaying ? "Sonando..." : "Probar sonido"}</span>
    </button>
  );
}
