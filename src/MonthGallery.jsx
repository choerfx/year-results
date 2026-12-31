import { assetPath } from './assetPath';
import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import PhotoViewer from './PhotoViewer';

const januaryPhotos = [
  'photo_2026-01-13_12-17-47.jpg',
  'photo_2026-01-15_19-09-56.jpg',
  'photo_2026-01-18_16-00-01.jpg',
  'photo_2025-04-06_14-35-11.jpg',
  'photo_2026-01-21_22-40-50.jpg',
  'photo_2026-01-22_13-57-40.jpg',
  'photo_2026-01-27_13-04-57.jpg'
];

const galleries = [
  { folder: 'january', files: januaryPhotos },
  { folder: 'february', files: Array.from({ length: 15 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_00-51-31.jpg') },
  { folder: 'march', files: Array.from({ length: 12 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-12-03.jpg') },
  { folder: 'april', files: Array.from({ length: 13 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-10-39.jpg') },
  { folder: 'may', files: [...Array.from({ length: 17 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-20-06.jpg'), 'video_2026-12-31_01-20-06.mp4', 'video_2026-12-31_01-20-06 (2).mp4'] },
  { folder: 'june', files: Array.from({ length: 23 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-29-57.jpg') },
  { folder: 'july', files: [...Array.from({ length: 18 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-33-34.jpg'), 'video_2026-12-31_01-33-34.mp4'] },
  { folder: 'september', files: Array.from({ length: 22 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-37-57.jpg') },
  { folder: 'august', files: [...Array.from({ length: 7 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-40-48.jpg'), 'video_2026-12-31_01-40-48.mp4'] },
  { folder: 'october', files: Array.from({ length: 12 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-44-11.jpg') },
  { folder: 'november', files: Array.from({ length: 16 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-46-41.jpg') },
  { folder: 'december', files: [...Array.from({ length: 25 }, (_, i) => 'photo_' + (i + 1) + '_2026-12-31_01-50-05.jpg'), 'video_2026-12-31_01-50-05.mp4'] }
];

export default function MonthGallery({ month, onVideoPlayingChange }) {
  const gallery = galleries[month];
  const photos = gallery?.files ?? [];
  const photoUrl = file => assetPath('photos/' + gallery.folder + '/' + file);
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [viewerIndex, setViewerIndex] = useState(null);
  const reduce = useReducedMotion();
  if (!photos.length) return null;

  function updateActive(event) {
    const el = event.currentTarget;
    const index = Math.max(0, Math.min(photos.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
    setActive(index);
  }
  function handleKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const el = track.current;
    const index = Math.max(0, Math.min(photos.length - 1, active + (event.key === 'ArrowRight' ? 1 : -1)));
    el.scrollTo({ left: index * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  }
  const stop = event => event.stopPropagation();
  function closeViewer(index) {
    setViewerIndex(null);
    const el = track.current;
    if (el) {
      el.scrollTo({ left: index * el.clientWidth, behavior: 'instant' });
      setActive(index);
      requestAnimationFrame(() => el.querySelectorAll('button')[index]?.focus({ preventScroll: true }));
    }
  }
  return <section className="month-gallery" aria-label="Фотографии месяца"
    onTouchStart={stop} onTouchMove={stop} onTouchEnd={stop} onTouchCancel={stop}>
    <div className="month-gallery__track" ref={track} onScroll={updateActive}
      onKeyDown={handleKey} tabIndex={0} role="region" aria-label="Галерея фотографий">
      {photos.map((file, index) => <figure key={file} className={'month-gallery__slide' + (active === index ? ' is-active' : '')}>
        <button type="button" className="month-gallery__open" aria-label={'Открыть ' + (file.endsWith('.mp4') ? 'видео ' : 'фотографию ') + (index + 1) + ' из ' + photos.length}
          onClick={() => setViewerIndex(index)}>
          {file.endsWith('.mp4') ? <><video src={photoUrl(file) + '#t=0.1'} muted playsInline preload="metadata"/><span className="month-gallery__play" aria-hidden="true">▶</span></> : <img src={photoUrl(file)} alt="" loading="lazy" decoding="async" draggable="false"/>}
        </button>
      </figure>)}
    </div>
    <div className="month-gallery__dots" aria-hidden="true">
      {photos.map((file, index) => <span key={file} className={active === index ? 'is-active' : ''}/>)}
    </div>
    {viewerIndex !== null && <PhotoViewer photos={photos.map(file => photoUrl(file))}
      initialIndex={viewerIndex} onClose={closeViewer} onVideoPlayingChange={onVideoPlayingChange}/>}
  </section>;
}
