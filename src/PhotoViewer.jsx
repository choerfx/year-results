import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

export default function PhotoViewer({ photos, initialIndex, onClose, onVideoPlayingChange }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const isVideo = photos[index].endsWith('.mp4');
  const dialog = useRef(null);
  const stage = useRef(null);
  const image = useRef(null);
  const view = useRef({ scale: 1, x: 0, y: 0 });
  const gesture = useRef({ points: new Map(), base: null, pinch: null, moved: false, pinched: false, drag: 0 });
  const lastTap = useRef(null);

  function paint(next, drag = 0) {
    const el = image.current;
    const box = stage.current;
    if (!el || !box) return;
    const scale = clamp(next.scale, 1, 5);
    const fit = Math.min(box.clientWidth / (el.naturalWidth || 1), box.clientHeight / (el.naturalHeight || 1));
    const maxX = Math.max(0, ((el.naturalWidth || 0) * fit * scale - box.clientWidth) / 2);
    const maxY = Math.max(0, ((el.naturalHeight || 0) * fit * scale - box.clientHeight) / 2);
    const x = clamp(next.x, -maxX, maxX);
    const y = clamp(next.y, -maxY, maxY);
    if (view.current.scale !== scale) setZoom(scale);
    view.current = { scale, x, y };
    el.style.transform = `translate3d(${x + drag}px,${y}px,0) scale(${scale})`;
  }

  function zoomAt(scale, point) {
    const rect = stage.current.getBoundingClientRect();
    const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const anchor = point || center;
    const old = view.current;
    const next = clamp(scale, 1, 5);
    const ratio = next / old.scale;
    paint({
      scale: next,
      x: anchor.x - center.x - (anchor.x - center.x - old.x) * ratio,
      y: anchor.y - center.y - (anchor.y - center.y - old.y) * ratio
    });
  }

  function changePhoto(step) {
    setIndex(current => clamp(current + step, 0, photos.length - 1));
  }

  useLayoutEffect(() => {
    if (!isVideo) return;
    return () => onVideoPlayingChange?.(false);
  }, [isVideo, index, onVideoPlayingChange]);

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el.open) el.showModal();
    return () => { if (el.open) el.close(); };
  }, []);

  useLayoutEffect(() => {
    view.current = { scale: 1, x: 0, y: 0 };
    setZoom(1);
    if (image.current) image.current.style.transform = '';
    gesture.current = { points: new Map(), base: null, pinch: null, moved: false, pinched: false, drag: 0 };
    lastTap.current = null;
  }, [index]);

  useLayoutEffect(() => {
    const el = stage.current;
    function wheel(event) {
      if (isVideo) return;
      event.preventDefault();
      zoomAt(view.current.scale * Math.exp(-event.deltaY * .002), { x: event.clientX, y: event.clientY });
    }
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [isVideo]);

  function pointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const g = gesture.current;
    const point = { x: event.clientX, y: event.clientY };
    g.points.set(event.pointerId, point);
    if (g.points.size === 1) {
      g.base = { point, ...view.current };
      g.moved = false;
      g.pinched = false;
      g.drag = 0;
    } else if (g.points.size === 2) {
      const [a, b] = [...g.points.values()];
      g.pinch = { distance: Math.max(1, distance(a, b)), mid: midpoint(a, b), ...view.current };
      g.pinched = true;
      g.drag = 0;
    }
  }

  function pointerMove(event) {
    const g = gesture.current;
    if (!g.points.has(event.pointerId)) return;
    g.points.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (g.points.size >= 2 && g.pinch) {
      const [a, b] = [...g.points.values()];
      const mid = midpoint(a, b);
      const rect = stage.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      const scale = clamp(g.pinch.scale * distance(a, b) / g.pinch.distance, 1, 5);
      const ratio = scale / g.pinch.scale;
      paint({ scale, x: mid.x - cx - (g.pinch.mid.x - cx - g.pinch.x) * ratio,
        y: mid.y - cy - (g.pinch.mid.y - cy - g.pinch.y) * ratio });
      return;
    }
    if (!g.base) return;
    const dx = event.clientX - g.base.point.x, dy = event.clientY - g.base.point.y;
    if (Math.hypot(dx, dy) > 8) g.moved = true;
    if (view.current.scale > 1) {
      paint({ scale: g.base.scale, x: g.base.x + dx, y: g.base.y + dy });
    } else if (!g.pinched) {
      g.drag = dx;
      paint(view.current, dx * .65);
    }
  }

  function pointerUp(event, cancelled = false) {
    const g = gesture.current;
    if (!g.points.has(event.pointerId)) return;
    g.points.delete(event.pointerId);
    if (g.points.size === 1) {
      g.base = { point: [...g.points.values()][0], ...view.current };
      g.pinch = null;
      return;
    }
    if (g.points.size) return;
    if (!cancelled && !g.pinched && view.current.scale === 1 && Math.abs(g.drag) > 55) {
      changePhoto(g.drag < 0 ? 1 : -1);
    } else if (!cancelled && !g.pinched && !g.moved) {
      const now = performance.now();
      if (lastTap.current && now - lastTap.current.time < 300 &&
          distance(lastTap.current, { x: event.clientX, y: event.clientY }) < 35) {
        zoomAt(view.current.scale > 1 ? 1 : 2.5, { x: event.clientX, y: event.clientY });
        lastTap.current = null;
      } else {
        lastTap.current = { time: now, x: event.clientX, y: event.clientY };
      }
    }
    paint(view.current);
    g.base = null;
    g.pinch = null;
    g.drag = 0;
  }

  function keyDown(event) {
    event.stopPropagation();
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      changePhoto(event.key === 'ArrowRight' ? 1 : -1);
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault(); zoomAt(view.current.scale + .5);
    } else if (event.key === '-') {
      event.preventDefault(); zoomAt(view.current.scale - .5);
    }
  }

  const stop = event => event.stopPropagation();
  return createPortal(<dialog ref={dialog} className="photo-viewer" aria-label="Просмотр фотографии"
    onCancel={event => { event.preventDefault(); onClose(index); }}
    onKeyDown={keyDown} onTouchStart={stop} onTouchMove={stop} onTouchEnd={stop}>
    <header className="photo-viewer__header">
      <button type="button" onClick={() => onClose(index)} autoFocus>Закрыть <span aria-hidden="true">×</span></button>
    </header>
    {isVideo ? <div ref={stage} className="photo-viewer__stage photo-viewer__stage--video">
      <video key={photos[index]} src={photos[index]} controls playsInline preload="metadata"
        onPlay={() => onVideoPlayingChange?.(true)} onPause={() => onVideoPlayingChange?.(false)}
        onEnded={() => onVideoPlayingChange?.(false)}/>
    </div> : <div ref={stage} className="photo-viewer__stage" onPointerDown={pointerDown} onPointerMove={pointerMove}
      onPointerUp={event => pointerUp(event)} onPointerCancel={event => pointerUp(event, true)}
      onDoubleClick={event => event.preventDefault()}>
      <img key={photos[index]} ref={image} src={photos[index]} alt={'Фотография ' + (index + 1)}
        draggable="false"/>
    </div>}
    {isVideo ? <footer className="photo-viewer__controls" aria-label="Переключение медиа">
      <button type="button" aria-label="Предыдущее" disabled={index === 0} onClick={() => changePhoto(-1)}>←</button>
      <button type="button" aria-label="Следующее" disabled={index === photos.length - 1} onClick={() => changePhoto(1)}>→</button>
    </footer> : <footer className="photo-viewer__controls" aria-label="Масштаб фотографии">
      <button type="button" aria-label="Уменьшить" disabled={zoom <= 1} onClick={() => zoomAt(view.current.scale - .5)}>−</button>
      <button type="button" aria-label="Сбросить масштаб" onClick={() => zoomAt(1)}>{Math.round(zoom * 100)}%</button>
      <button type="button" aria-label="Увеличить" disabled={zoom >= 5} onClick={() => zoomAt(view.current.scale + .5)}>+</button>
    </footer>}
  </dialog>, document.body);
}
