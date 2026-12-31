import { assetPath } from './assetPath';
import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const motifs = [
  [25932, '#c4e1dc'], [5333, '#e6bf9e'], [353965, '#e9a6a4'],
  [354241, '#e9ce83'], [354269, '#e9dfbc'], [19659, '#a9d1c5'],
  [551, '#e8c47b'], [7406, '#e2b65c'], [322843, '#db995f'],
  [245385, '#c89c72'], [229927, '#e2aa68'], [173819, '#b5c9ad']
];
const snowColor = '#e6e9d8';
const artworkCache = new Map();

function loadArtwork(id, color) {
  if (artworkCache.has(id)) return artworkCache.get(id);
  const promise = new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      try {
        const size = 320;
        const scratch = document.createElement('canvas');
        scratch.width = scratch.height = size;
        const ctx = scratch.getContext('2d', { willReadFrequently: true });
        const ratio = (image.naturalWidth || 1) / (image.naturalHeight || 1);
        const w = ratio >= 1 ? size : Math.max(1, Math.round(size * ratio));
        const h = ratio >= 1 ? Math.max(1, Math.round(size / ratio)) : size;
        ctx.drawImage(image, 0, 0, w, h);
        const pixels = ctx.getImageData(0, 0, w, h);
        const data = pixels.data;
        const rgb = color.match(/\w\w/g).map(hex => parseInt(hex, 16));
        let left = w, top = h, right = -1, bottom = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const luminance = (.2126 * data[i] + .7152 * data[i + 1] + .0722 * data[i + 2]) / 255;
            const alpha = Math.round(data[i + 3] * (1 - luminance));
            data[i] = rgb[0]; data[i + 1] = rgb[1]; data[i + 2] = rgb[2]; data[i + 3] = alpha;
            if (alpha > 12) {
              left = Math.min(left, x); right = Math.max(right, x);
              top = Math.min(top, y); bottom = Math.max(bottom, y);
            }
          }
        }
        if (right < left) throw Error('Empty illustration');
        ctx.putImageData(pixels, 0, 0);
        const trimmed = document.createElement('canvas');
        trimmed.width = right - left + 1;
        trimmed.height = bottom - top + 1;
        trimmed.getContext('2d').drawImage(scratch, left, top, trimmed.width, trimmed.height, 0, 0, trimmed.width, trimmed.height);
        resolve(trimmed);
      } catch (error) { reject(error); }
    };
    image.onerror = reject;
    image.src = assetPath('ambient-art/oc-' + id + '.svg');
  });
  artworkCache.set(id, promise);
  promise.catch(() => artworkCache.delete(id));
  return promise;
}

export default function AmbientParticles({ month }) {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();
  const motif = month == null ? null : motifs[month] || null;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return;
    let width = 0, height = 0, particles = [], frame, last = 0, started = 0;
    let artwork = null, disposed = false;
    const random = (min, max) => min + Math.random() * (max - min);

    function makeParticle(initial) {
      return {
        x: random(0, width), y: initial ? random(0, height) : -30,
        size: motif ? random(15, 29) : random(1.1, 3.2),
        speed: motif ? random(13, 30) : random(14, 35),
        phase: random(0, Math.PI * 2), sway: random(6, 21),
        angle: random(-.65, .65), spin: random(-.2, .2),
        alpha: motif ? random(.18, .38) : random(.17, .39)
      };
    }
    function resize() {
      width = window.innerWidth; height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(motif ? 42 : 75, Math.max(motif ? 14 : 26, Math.round(width * height / (motif ? 20000 : 11000))));
      particles = Array.from({ length: count }, () => makeParticle(true));
      if (reduce) draw(0, 1);
    }
    function draw(dt, fade) {
      context.clearRect(0, 0, width, height);
      context.fillStyle = snowColor;
      particles.forEach(p => {
        p.y += p.speed * dt;
        p.phase += dt * .7;
        p.x += Math.sin(p.phase) * p.sway * dt;
        p.angle += p.spin * dt;
        if (p.y > height + 30) Object.assign(p, makeParticle(false));
        if (p.x < -30) p.x = width + 25;
        if (p.x > width + 30) p.x = -25;
        const edge = Math.min(1, Math.max(0, (p.y + 30) / 55), Math.max(0, (height + 30 - p.y) / 55));
        context.globalAlpha = p.alpha * fade * edge;
        if (artwork) {
          const scale = p.size / Math.max(artwork.width, artwork.height);
          const w = artwork.width * scale, h = artwork.height * scale;
          context.save();
          context.translate(p.x, p.y);
          context.rotate(p.angle);
          context.drawImage(artwork, -w / 2, -h / 2, w, h);
          context.restore();
        } else if (!motif) {
          context.beginPath();
          context.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          context.fill();
        }
      });
      context.globalAlpha = 1;
    }
    function animate(time) {
      if (!started) started = time;
      if (!last) last = time;
      if (time - last >= 32) {
        const dt = Math.min((time - last) / 1000, .06);
        last = time;
        draw(dt, Math.min(1, (time - started) / 800));
      }
      frame = requestAnimationFrame(animate);
    }
    function visibility() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden && !reduce) frame = requestAnimationFrame(animate);
    }
    async function start() {
      if (motif) {
        try { artwork = await loadArtwork(motif[0], motif[1]); }
        catch { return; }
      }
      if (disposed) return;
      resize();
      if (!reduce && !document.hidden) frame = requestAnimationFrame(animate);
      window.addEventListener('resize', resize);
      document.addEventListener('visibilitychange', visibility);
    }
    start();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visibility);
      context.clearRect(0, 0, width, height);
    };
  }, [motif, reduce]);

  return <canvas ref={canvasRef} className="ambient-particles" aria-hidden="true"/>;
}
