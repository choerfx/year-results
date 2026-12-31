import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { m, useReducedMotion } from 'framer-motion';
import TextReveal from './TextReveal';
import { decorate } from './EditorialText';
import letterText from './final-letter.txt?raw';

const paragraphs = letterText.trim().split(/\r?\n+/);
const cracks = [
  'M50 132 L41 113 L38 91 L25 72 L22 48 L9 26 L0 19',
  'M50 132 L58 108 L70 94 L75 68 L89 49 L100 42',
  'M50 132 L32 128 L19 116 L0 109',
  'M50 132 L70 126 L86 114 L100 111',
  'M50 132 L43 149 L28 163 L18 180',
  'M50 132 L62 151 L79 165 L87 180',
  'M38 91 L46 79 L43 61 L50 40',
  'M70 94 L86 87 L100 78',
  'M19 116 L15 100 L4 91',
  'M62 151 L75 148 L90 154 L100 151',
  'M25 72 L13 68 L0 57'
];

function Shatter() {
  const reduce = useReducedMotion();
  return createPortal(<div className="shatter" role="status" aria-label="Конец истории" onTouchStart={event => event.stopPropagation()} onTouchMove={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()}>
    {!reduce && <m.svg className="shatter__cracks" viewBox="0 0 100 180" preserveAspectRatio="none" aria-hidden="true">
      {cracks.map((path, index) => <m.path key={path} d={path} fill="none" stroke="#f8e6ba"
        strokeWidth=".45" initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [.9, .9, .4] }}
        transition={{ duration: .65, delay: index * .035, ease: 'easeOut' }}/>)}
      {[
        '0,19 22,48 25,72 38,91 41,113 0,109',
        '100,42 89,49 75,68 70,94 58,108 50,132 100,111',
        '0,109 32,128 50,132 43,149 18,180 0,180',
        '50,132 70,126 100,111 100,180 87,180 62,151'
      ].map((points, index) => <m.polygon key={points} points={points} fill="#e5c27b"
        initial={{ opacity: 0 }} animate={{ opacity: [0, .13, 0], x: (index % 2 ? 1 : -1) * 28, y: 30, rotate: (index % 2 ? 1 : -1) * 8 }}
        transition={{ duration: 1.1, delay: .45, ease: 'easeIn' }}/>)}
    </m.svg>}
    <m.div className="shatter__black" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: reduce ? .25 : 1.7, delay: reduce ? 0 : .6, ease: 'easeInOut' }}/>
  </div>, document.body);
}

export default function FinalLetter({ scene, scrollRef }) {
  const lastRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    const root = scrollRef.current;
    const last = lastRef.current;
    if (!root || !last || ready) return;
    function check() {
      const threshold = root.getBoundingClientRect().top + root.clientHeight * .75;
      if (last.getBoundingClientRect().bottom <= threshold) setReady(true);
    }
    check();
    root.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      root.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [scrollRef, ready]);

  return <section className={'final-letter' + (ready ? ' final-letter--ready' : '')}>
    <header className="final-letter__heading">
      <div className="eyebrow"><TextReveal mode="words">ДЛЯ <span className="final-letter__name">ДАШИ</span></TextReveal></div>
      <h1><TextReveal mode="lines">{scene.title}</TextReveal></h1>
    </header>
    <div className="final-letter__previous">
      {paragraphs.slice(0, -1).map((paragraph, index) => <p key={index}><TextReveal mode="lines">{decorate(paragraph, 'letter')}</TextReveal></p>)}
    </div>
    <p ref={lastRef} className="final-letter__last"><TextReveal mode="lines">{decorate(paragraphs.at(-1), 'letter')}</TextReveal></p>
    <footer className="final-letter__footer">
      <button type="button" className={'final-letter__button' + (ready ? ' is-visible' : '')}
        disabled={!ready || broken} tabIndex={ready ? 0 : -1} onClick={() => setBroken(true)}>
        запись на расстрел
      </button>
    </footer>
    {broken && <Shatter/>}
  </section>;
}
