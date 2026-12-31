import { assetPath } from './assetPath';
import React from 'react';
import { m, useReducedMotion } from 'framer-motion';

const artwork = {
  fir: '/illustrations/fir.svg',
  bell: '/illustrations/bell.svg',
  daffodil: '/illustrations/daffodil.svg',
  star: '/illustrations/star.svg',
  letter: '/illustrations/letter.svg',
  snowflake: '/illustrations/snowflake.svg',
  rose: '/illustrations/rose.png',
  wreath: '/illustrations/daisy-wreath.png',
  butterfly: '/illustrations/butterfly.svg',
  sun: '/illustrations/sun.svg',
  sunflower: '/illustrations/sunflower.svg',
  maple: '/illustrations/maple.svg',
  acorns: '/illustrations/acorns.svg',
  candle: '/illustrations/candle.svg',
  winter: '/illustrations/winter.svg',
  book: '/illustrations/web-book.svg',
  books: '/illustrations/web-books.svg',
  calendar: '/illustrations/web-calendar.svg',
  clock: '/illustrations/web-clock.svg',
  abacus: '/illustrations/web-abacus.svg',
  telephone: '/illustrations/web-telephone.svg',
  hourglass: '/illustrations/web-hourglass.svg',
  quill: '/illustrations/web-quill.svg',
  envelope: '/illustrations/web-envelope.svg',
  house: '/illustrations/web-house.svg',
  ring: '/illustrations/web-ring.svg',
  finalLetter: '/illustrations/web-letter.svg'
};

const chapterMotifs = [
  'snowflake', 'letter', 'rose', 'daffodil', 'wreath', 'butterfly',
  'sun', 'sunflower', 'maple', 'acorns', 'candle', 'winter'
];
const sceneMotifs = {
  cover: 'fir', intro: 'book', start: 'bell', stat: 'books',
  quiz: 'calendar', peak: 'clock', stats: 'abacus',
  calls: 'telephone', longcall: 'hourglass', little: 'quill', letter: 'finalLetter'
};
const storyMotifs = {
  '14–15 АВГУСТА': 'envelope',
  '2 АПРЕЛЯ': 'house',
  '19 АПРЕЛЯ': 'ring'
};

function resolveArtwork(type, month, variant) {
  if (type === 'month') return chapterMotifs[month];
  if (type === 'stories') return storyMotifs[variant] || 'finalLetter';
  return sceneMotifs[type] || 'book';
}

export function getSceneArtworkUrls(type, month, variant) {
  const motif = resolveArtwork(type, month, variant);
  return (type === 'cover' ? [motif, 'star'] : [motif]).map(name => assetPath(artwork[name]));
}

export default function SceneArt({ type, month, variant, artRef, artChanged }) {
  const motif = resolveArtwork(type, month, variant);
  const isChapter = type === 'month';
  const reduce = useReducedMotion();
  const motion = {
    enter: { opacity: 1 },
    active: { opacity: 1 },
    exit: { opacity: 0, transition: { duration: reduce ? .1 : .22 } }
  };
  return <m.div variants={motion} ref={artRef} className={'scene-art scene-art--' + type + (artChanged ? '' : ' art-still')} aria-hidden="true">
    <div className={'art-stage art-stage--' + motif + (isChapter ? ' art-stage--chapter' : '')}
      style={{'--art-tilt': (isChapter ? ((month % 3) - 1) * 4 : 0) + 'deg', '--art-offset': (isChapter ? (month % 2 ? 5 : -5) : 0) + '%'}}>
      <img className={'illustration illustration--' + motif + ' art-main'} src={assetPath(artwork[motif])} alt="" draggable="false" decoding="async"/>
      {type === 'cover' && <img className="illustration illustration--star art-satellite" src={assetPath(artwork.star)} alt="" draggable="false" decoding="async"/>}
    </div>
  </m.div>;
}
