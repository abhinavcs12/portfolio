import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function AmbientAudioToggle() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleAudio = async () => {
    if (!playing) {
      if (!ctxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(340, ctx.currentTime);

        // Warm soothing ambient chord (C2, G2, D3, E3)
        const freqs = [65.41, 98.0, 146.83, 164.81];
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          osc.connect(filter);
          osc.start();
        });

        filter.connect(masterGain);
        masterGain.connect(ctx.destination);
        ctxRef.current = ctx;
        gainRef.current = masterGain;
      }

      if (ctxRef.current.state === "suspended") {
        await ctxRef.current.resume();
      }
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.045,
          ctxRef.current.currentTime + 0.8
        );
      }
      setPlaying(true);
    } else {
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          ctxRef.current.currentTime + 0.5
        );
      }
      setPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-label={playing ? "Mute ambient audio" : "Play soothing ambient audio"}
      title={playing ? "Sound On (Click to mute)" : "Play soothing ambient sound"}
      className="font-mono-label flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] tracking-wider uppercase transition-opacity hover:opacity-80"
      style={{
        borderColor: playing ? "var(--accent)" : "var(--border)",
        color: playing ? "var(--accent)" : "var(--text-muted)",
      }}
    >
      {playing ? <Volume2 size={13} /> : <VolumeX size={13} />}
      <span className="hidden sm:inline">{playing ? "Sound On" : "Sound Off"}</span>
    </button>
  );
}
