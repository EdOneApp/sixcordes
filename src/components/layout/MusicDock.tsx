"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSon } from "@/lib/store";
export default function MusicDock() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false),
    [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.18;
    try {
      if (localStorage.getItem("jiphi-music-sound") === "off")
        useSon.setState({ actif: false });
    } catch {}
    const start = () => {
      if (useSon.getState().actif) el.play().catch(() => {});
    };
    const sync = useSon.subscribe((state, previous) => {
      if (state.actif === previous.actif) return;
      try {
        localStorage.setItem("jiphi-music-sound", state.actif ? "on" : "off");
      } catch {}
      if (state.actif) start();
      else el.pause();
    });
    const gesture = (event: Event) => {
      if (
        (event.target as HTMLElement)?.closest?.(
          "[data-sound-control],.sc-music",
        )
      )
        return;
      if (el.paused) start();
    };
    start();
    window.addEventListener("pointerdown", gesture, { passive: true });
    window.addEventListener("keydown", gesture);
    return () => {
      sync();
      window.removeEventListener("pointerdown", gesture);
      window.removeEventListener("keydown", gesture);
    };
  }, []);
  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (!el.paused) {
      useSon.setState({ actif: false });
      return;
    }
    if (!useSon.getState().actif) useSon.setState({ actif: true });
    else el.play().catch(() => {});
  }
  return (
    <div className="sc-music">
      <audio
        ref={audio}
        src="/audio/music.mp3"
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        data-sound-control
        onClick={toggle}
        disabled={failed}
        aria-label={
          playing
            ? "Couper la musique et les instruments"
            : "Activer la musique"
        }
        aria-pressed={playing}
      >
        {playing ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>
          {failed
            ? "Musique indisponible"
            : playing
              ? "Musique en cours"
              : "Activer la musique"}
        </span>
        <span
          className={`sc-equalizer ${playing ? "is-playing" : ""}`}
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}
