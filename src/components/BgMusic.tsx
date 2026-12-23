import { useEffect, useRef, useState } from 'react';

const SRC = '/bg-music.mp3';
const KEY = 'vryks-music';

/** Looping background track. Browsers block sound until the visitor interacts, so it starts then. */
export function BgMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = audio.current!;
    el.volume = 0.35;
    const events = ['click', 'keydown', 'touchend'] as const;
    const stop = () => events.forEach((e) => window.removeEventListener(e, start));
    const start = (e?: Event) => {
      // The toggle handles its own clicks.
      if (e && button.current?.contains(e.target as Node)) return;
      if (localStorage.getItem(KEY) === 'off') return;
      el.play().then(stop, () => {});
    };
    events.forEach((e) => window.addEventListener(e, start));
    const ready = () => setAvailable(true);
    el.addEventListener('loadedmetadata', ready);
    el.src = SRC;
    start();
    return () => {
      stop();
      el.removeEventListener('loadedmetadata', ready);
    };
  }, []);

  const toggle = () => {
    const el = audio.current!;
    if (el.paused) {
      localStorage.removeItem(KEY);
      el.play().catch(() => {});
    } else {
      localStorage.setItem(KEY, 'off');
      el.pause();
    }
  };

  return (
    <>
      <audio ref={audio} loop preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        ref={button}
        type="button"
        className="music-toggle lbl"
        hidden={!available}
        aria-pressed={playing}
        aria-label="Background music"
        onClick={toggle}
        data-cursor={playing ? 'Mute' : 'Play'}
      >
        <span aria-hidden>♪</span>
        <span className="music-text"> {playing ? 'Music on' : 'Music off'}</span>
      </button>
    </>
  );
}
