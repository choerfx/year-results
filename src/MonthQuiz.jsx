import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';

export default function MonthQuiz({ months, onNext }) {
  const dialog = useRef(null);
  const closeTimer = useRef(null);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = dialog.current;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    if (selected === null) return;
    const timer = window.setTimeout(() => setFinished(true), 1500);
    return () => window.clearTimeout(timer);
  }, [selected]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  function close(advance = false) {
    if (closing) return;
    setClosing(true);
    closeTimer.current = window.setTimeout(() => {
      dialog.current?.close();
      setOpen(false);
      setClosing(false);
      if (advance) onNext();
    }, reduce ? 0 : 260);
  }

  const stop = event => event.stopPropagation();
  const gridMotion = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 8 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: reduce ? 0 : .25, staggerChildren: reduce ? 0 : .035 }
    },
    exit: { opacity: 0, y: reduce ? 0 : -8, transition: { duration: reduce ? 0 : .25 } }
  };
  const cellMotion = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 7 },
    visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : .28, ease: [.16, 1, .3, 1] } }
  };

  return <>
    <m.button className="quiz-open" type="button" onClick={() => setOpen(true)}
      whileTap={reduce ? undefined : { scale: .97 }}>Выбрать месяц</m.button>
    <dialog ref={dialog} className={'month-quiz-dialog' + (closing ? ' is-closing' : '')} aria-labelledby="month-quiz-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === dialog.current) close(); }}
      onTouchStart={stop} onTouchMove={stop} onTouchEnd={stop} onTouchCancel={stop}>
      <div className="month-quiz-dialog__inner">
        <header className="month-quiz-dialog__header">
          <h2 id="month-quiz-title">Выбор месяца</h2>
          <button type="button" className="month-quiz-close" aria-label="Закрыть выбор месяца" onClick={() => close()}>×</button>
        </header>
        <AnimatePresence mode="wait">
          {finished ? <m.div key="result" className="month-quiz-result" aria-live="polite"
            initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : .35, ease: [.16, 1, .3, 1] }}>
            <span className="month-quiz-choice is-correct">февраль</span>
            <m.button className="quiz-next" type="button" onClick={() => close(true)}
              whileTap={reduce ? undefined : { scale: .97 }}>Дальше</m.button>
          </m.div> : <m.div key="grid" className="month-quiz-grid"
            variants={gridMotion} initial="hidden" animate="visible" exit="exit">
            {months.map((month, index) => <m.button key={month} type="button" variants={cellMotion}
              className={'month-quiz-choice' + (selected !== null && index === 1 ? ' is-correct' : selected === index ? ' is-wrong' : '')}
              disabled={selected !== null} onClick={() => setSelected(index)}
              whileTap={reduce || selected !== null ? undefined : { scale: .96 }}>
              {month.toLowerCase()}
            </m.button>)}
          </m.div>}
        </AnimatePresence>
      </div>
    </dialog>
  </>;
}
