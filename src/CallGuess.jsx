import React, { useEffect, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import TextReveal from './TextReveal';

const target = 271;
const adjustmentKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'];

export default function CallGuess({ title, onReady }) {
  const [guess, setGuess] = useState(500);
  const [phase, setPhase] = useState('guess');
  const reduce = useReducedMotion();
  const distance = Math.abs(guess - target);
  const rating = distance <= 20 ? 'close' : distance <= 80 ? 'near' : 'far';
  const commit = () => setPhase(current => current === 'guess' ? 'answer' : current);

  useEffect(() => {
    if (phase === 'answer') {
      const timer = window.setTimeout(() => setPhase('merged'), 1500);
      return () => window.clearTimeout(timer);
    }
    if (phase === 'merged') {
      const timer = window.setTimeout(() => onReady(true), reduce ? 0 : 550);
      return () => window.clearTimeout(timer);
    }
  }, [phase, reduce, onReady]);
  const transition = { duration: reduce ? 0 : .52, ease: [.16, 1, .3, 1] };
  const stop = event => event.stopPropagation();

  return <section className="call-guess">
    <h1><TextReveal mode="words">{title}</TextReveal></h1>
    <div className={'call-guess__display call-guess__display--' + phase + ' call-guess__display--' + rating}>
      <m.div className="call-guess__number call-guess__number--guess"
        initial={false}
        animate={{ left: phase === 'merged' ? '50%' : phase === 'answer' ? '25%' : '50%', opacity: phase === 'merged' ? 0 : 1 }}
        transition={transition}>
        <span>{guess}</span>
        {phase === 'answer' && <small>твой ответ</small>}
      </m.div>
      {phase !== 'guess' && <m.div className="call-guess__number call-guess__number--target"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ left: phase === 'merged' ? '50%' : '75%', opacity: 1 }}
        transition={transition}>
        <span>{target}</span><small>{phase === 'merged' ? 'час разговоров' : 'часов'}</small>
      </m.div>}
    </div>
    {phase === 'guess' && <div className="call-guess__control"
      onTouchStart={stop} onTouchMove={stop} onTouchEnd={stop} onTouchCancel={stop}>
      <input type="range" min="1" max="1000" value={guess}
        aria-label="Сколько часов мы были в звонках"
        style={{ '--range-progress': ((guess - 1) / 999 * 100) + '%' }}
        onChange={event => setGuess(Number(event.target.value))}
        onPointerDown={event => event.currentTarget.setPointerCapture(event.pointerId)}
        onPointerUp={commit}
        onKeyUp={event => { if (adjustmentKeys.includes(event.key) || event.key === 'Enter' || event.key === ' ') commit(); }}/>
      <div className="call-guess__limits" aria-hidden="true"><span>1 ч</span><span>1000 ч</span></div>
    </div>}
    <span className="call-guess__sr" role="status">{phase === 'merged' ? '271 час разговоров' : phase === 'answer' ? 'Твой ответ: ' + guess + '. Правильный ответ: 271 час.' : ''}</span>
  </section>;
}
