import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/audio/music.mp3";

export function AmbientAudioToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);
  const sourceConnectedRef = useRef(false);

  const startSynthFallback = async () => {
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

      const freqs = [65.41, 98.0, 146.83, 164.81];
      oscsRef.current = freqs.map((f) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(filter);
        osc.start();
        return osc;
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
  };

  const toggleAudio = async () => {
    if (!playing) {
      try {
        if (!audioRef.current) {
          const el = new Audio(AUDIO_SRC);
          el.loop = true;
          el.playbackRate = 0.88; // Slightly slower, warmer ambient feel
          el.volume = 0.24;
          audioRef.current = el;
        }

        if (!sourceConnectedRef.current && audioRef.current) {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext;
          const ctx = ctxRef.current ?? new AudioCtx();
          ctxRef.current = ctx;
          if (ctx.state === "suspended") await ctx.resume();

          const src = ctx.createMediaElementSource(audioRef.current);
          const lowpass = ctx.createBiquadFilter();
          lowpass.type = "lowpass";
          lowpass.frequency.setValueAtTime(1200, ctx.currentTime);

          src.connect(lowpass);
          lowpass.connect(ctx.destination);
          sourceConnectedRef.current = true;
        } else if (ctxRef.current?.state === "suspended") {
          await ctxRef.current.resume();
        }

        await audioRef.current.play();
        setPlaying(true);
      } catch {
        await startSynthFallback();
        setPlaying(true);
      }
    } else {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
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
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      oscsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already stopped
        }
      });
      oscsRef.current = [];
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
