'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [requested, setRequested] = useState<boolean | null>(null);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => setRequested(!motion.matches);
    preference();
    motion.addEventListener('change', preference);
    return () => motion.removeEventListener('change', preference);
  }, []);

  useEffect(() => {
    const film = video.current!;
    if (!requested || failed) {
      film.pause();
      return;
    }

    let visible = false;
    function sync() {
      if (!visible || document.hidden) {
        film.pause();
        return;
      }
      if (!film.hasAttribute('src')) {
        film.src = matchMedia('(max-width: 600px)').matches
          ? '/hero/core.mp4'
          : '/hero/facility.mp4';
      }
      film.play().catch(error => {
        if (error.name !== 'AbortError') setRequested(false);
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(film);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [requested, failed]);

  return (
    <>
      <video ref={video} muted playsInline loop preload="none" aria-hidden="true"
        className="hero-film" poster="/hero/facility.webp"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setFailed(true)} />
      <button type="button" className="film-control" hidden={requested === null || failed}
        onClick={() => setRequested(!playing)}
        aria-label={playing ? 'Pause background video' : 'Play background video'}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M3 2h3v12H3zm7 0h3v12h-3z' : 'M4 1l10 7-10 7z'} />
        </svg>
      </button>
    </>
  );
}
