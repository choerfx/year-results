import { useEffect, useRef, useState } from 'react';

const fadeDuration = 1800;

export default function useSoundtrack(trackIndex, videoPlaying) {
  const openingRef = useRef(null);
  const middleRef = useRef(null);
  const finalRef = useRef(null);
  const graph = useRef(null);
  const levels = useRef([1, 0, 0]);
  const [enabled, setEnabled] = useState(false);

  function setLevel(index, level) {
    levels.current[index] = level;
    if (graph.current) {
      graph.current.gains[index].gain.value = level;
    } else {
      const audio = [openingRef, middleRef, finalRef][index].current;
      if (audio) audio.volume = level;
    }
  }

  async function startMusic() {
    const tracks = [openingRef.current, middleRef.current, finalRef.current];
    if (tracks.some(track => !track)) throw Error('Audio unavailable');

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass && !graph.current) {
      try {
        const context = new AudioContextClass();
        const gains = tracks.map((audio, index) => {
          const gain = context.createGain();
          gain.gain.value = levels.current[index];
          context.createMediaElementSource(audio).connect(gain);
          gain.connect(context.destination);
          return gain;
        });
        graph.current = { context, gains };
      } catch {
        // Fall back to media element volume when Web Audio is unavailable.
      }
    }
    tracks.slice(1).forEach(track => {
      track.preload = 'auto';
      track.load();
    });
    const resume = graph.current?.context.resume();
    const play = tracks[0].play();
    await Promise.all([resume, play]);
    setEnabled(true);
  }

  useEffect(() => {
    if (!enabled) return;
    const tracks = [openingRef.current, middleRef.current, finalRef.current];
    if (tracks.some(track => !track)) return;
    if (videoPlaying) {
      tracks.forEach((track, index) => {
        track.pause();
        setLevel(index, index === trackIndex ? 1 : 0);
      });
      return;
    }
    let cancelled = false;
    let frame;

    async function switchTrack() {
      try {
        await tracks[trackIndex].play();
      } catch {
        return;
      }
      if (cancelled) return;
      const from = [...levels.current];
      let start;
      const tick = time => {
        start ??= time;
        const progress = Math.min(1, (time - start) / fadeDuration);
        const eased = progress * progress * (3 - 2 * progress);
        tracks.forEach((_, index) => {
          const goal = index === trackIndex ? 1 : 0;
          setLevel(index, from[index] + (goal - from[index]) * eased);
        });
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          tracks.forEach((track, index) => {
            if (index !== trackIndex) {
              track.pause();
              if (index === 2) track.currentTime = 0;
            }
          });
        }
      };
      frame = requestAnimationFrame(tick);
    }

    switchTrack();
    return () => {
      cancelled = true;
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [enabled, trackIndex, videoPlaying]);

  useEffect(() => () => {
    graph.current?.context.close().catch(() => {});
  }, []);

  return { openingRef, middleRef, finalRef, startMusic };
}
