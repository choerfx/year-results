import { assetPath } from './assetPath';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, LazyMotion, domAnimation, m, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useIsPresent, useInView } from 'framer-motion';
import './styles.css';
import SceneArt, { getSceneArtworkUrls } from './SceneArt';
import MonthGallery from './MonthGallery';
import MonthQuiz from './MonthQuiz';
import CallGuess from './CallGuess';
import TextReveal from './TextReveal';
import EditorialText from './EditorialText';
import { monthNarratives } from './monthNarratives';
import FinalHeart from './FinalHeart';
import FinalLetter from './FinalLetter';
import useSoundtrack from './useSoundtrack';
import AmbientParticles from './AmbientParticles';

const months=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const monthWords = [
  ['ого', 135], ['даша', 94], ['тоже', 140], ['бля', 355],
  ['было', 103], ['ваще', 89], ['тоже', 82], ['только', 85],
  ['оке', 58], ['доброе', 43], ['оке', 52], ['потом', 37]
];
const wordPlural = new Intl.PluralRules('ru');
const times = count => ({ one: 'раз', few: 'раза', many: 'раз', other: 'раза' })[wordPlural.select(count)];

let lastWheelNavigation = -Infinity;
const imageCache = new Map();
function prepareArtwork(url) {
  if (imageCache.has(url)) return;
  const image = new Image();
  image.decoding = 'async';
  image.src = url;
  imageCache.set(url, image);
  image.decode?.().catch(() => imageCache.delete(url));
  while (imageCache.size > 4) imageCache.delete(imageCache.keys().next().value);
}
const scenes=[
 {type:'cover',kicker:'конец страданий(недолго)',title:<>итоги нашего<br/><em>ебанутого года</em></>,text:'этот сайт я посвятил нашим с тобой итогам года, хз вместил инфу о которой додумался и тд тп кароче наслаждайся моими ебейшими навыками лол',cta:'Открыть нашу историю'},
 {type:'intro',kicker:'пару слов перед началом...',title:<>ЭТОТ ГОД<br/><em>БЫЛ НЕПРОСТЫМ</em></>,text:'Ваще этот год был самым ахуенным в моей жизни, не знаю как у тебя если честна, но для меня он ахуенен как минимум потому что я провел его бок о бок с тобой, так еще и у нас с тобой палучилося все наканецта и мы ваще встречаемся и самая счастливая пара на свете гы. Правильна говорят как встретишь год так его и проведешь, провел я его ахуенно, вместе с тобой',cta:'Дальше'},
 {type:'start',kicker:'ну... начнем чо.',title:<>Декабрь 2025<br/><em>года? что?</em></>,text:'все началось с некой затравки от тебя, когда ты сказала что машка зовет нас вместе нгшку отметить, ух чорт обоже как я тогда обрадовался что рял есть шансы на отмечание нг С ТОБОЙ!!!!!!',cta:'К январю'},
 ...months.map((m,i)=>({type:'month',kicker:`хх.${String(i+1).padStart(2,'0')}.2026`,title:m,text:i === 1 ? "В феврале я уже могу вспомнить больше всяких событий. Сильнее всего наверное тем, что тогда у мя появился впервые ХОРОШИЙ телефон которым приятно пользоваться,  как мы тогда играли в секай и бравлик, а также как мы угарали с моей иишки которая дорисовывает китай-тянок.\n\nЕще я оч харашо помню твой мега пиздатый подаарок на 14 февраля, ту коробку и все открытки оттуда, боже, самый ахуенный из всех твоих подарков(кстати последний на момент написания текста, но на нг, вроде как, ты падаришь новую открытку, ура, спустя почти год гы).\n\nЕще помню как ты тада писала о том, что ты скучала по мне, что аж до тряски, ме тогда так тепло на душе стало что кому то нужен, ну и как я к те примчал и темный засос поставил тоже помню ХАХАХАХАХАХХАХАХХХА.\n\nНу а еще ты тогда впервые запустила стардью, да, живи с этим\n\nВ плане фоток уже лучше, уже есть твои фотки, а еще нашел мега уебанскую фотку себя с длинными волосами фу буэ как ты это терпела" : i === 0 ? 'На самом деле январь палучился оч ахуенным как минимум потому, что мы тада начали встречаца, а ваще ес честно я не могу прям такого чего то ахуенного вспомнить кроме этого фактора, сарян. Но то что мы с табой жоска смачно резко неожиданно засасались прям считай на мою дршку и начали встерчаца меня вводит в ступор до сих пор... По фоткам этот месяц был скучноват если честно... Ничо интереснава я не нашел(только олю коровину лол кек)' : monthNarratives[i - 2],cta:i===11?'К итогам года':'Следующий месяц',month:i,word:monthWords[i][0],wordCount:monthWords[i][1]})),
 {type:'stat',kicker:'',title:'я думал будет больше...',rows:[
   ['260 сообщений в день','уже есть примерно.'],
   ['11 сообщений в час','если распределить на весь год.'],
   ['1 сообщение каждые 5 минут 32 секунды','круглосуточно на протяжении года.'],
   ['26 часов чтения','больше суток без перерыва.'],
   ['950 страниц переписки','почти три тома "Войны и мира".'],
   ['79 часов разговора','почти 3 суток и 7 часов, если произнести всё вслух.']
 ],cta:'Посмотреть активность'},
 {type:'quiz',kicker:'гэс зэ намбэр',title:<>Попробуй угадать месяц</>,text:'Как думаешь в каком месяце был самый активный день??',cta:'Выбрать месяц'},
 {type:'peak',kicker:'',title:<>Активный день</>,text:'4 февраля был наш самый активный день. 1832 ЕБУЧИХ СООБЩЕНИЙ\nА самым активным месяцем в целом стал апрель - 11 786 сообщений',cta:'Ещё немного цифр'},
 {type:'stats',kicker:'небольшой вкид',title:'Скока чо мы написали',cta:'Угадать время звонков'},
 {type:'calls',kicker:'еще один гэс зэ намбэр',title:'Сколько часов мы были в звонках?'}, 
 {type:'longcall',kicker:'мы говорили...',title:<><span className="editorial-accent editorial-accent--number">271</span> час<br/><em><span className="editorial-accent editorial-accent--number">40</span> минут.</em></>,text:'А самый длинный звонок длился 3 часа 49 минут 56 секунд — 11 июля.',cta:'Наши словечки'},
 {type:'little',kicker:'МЕЛОЧОВКА',title:'Наши частые соо',phrases:['ты дура','САША','ахахаха','хз ваще','оке','сто проц'],cta:'К историям'},
 {type:'stories',kicker:'14–15 АВГУСТА',title:<>Письма<br/><em>в будущее.</em></>,text:'14 августа в 23:59 Саша предложил написать друг другу большие письма и открыть их через год. На следующий день уточнил: "напишешь письмо".\n\n4 октября Даша сообщила, что письмо ещё не написала.',cta:'Ещё история'},
 {type:'stories',kicker:'2 АПРЕЛЯ',title:<>Планы<br/><em>на жизнь.</em></>,text:'Саша:\n"давай когда будем жить вместе заведем бычий цепень"\n\nНеобычная семейная мечта, ничего не скажешь.',cta:'Ещё история'},
 {type:'stories',kicker:'19 АПРЕЛЯ',title:<>Кто первый<br/><em>предложит?</em></>,text:'Саша написал Даше:\n"если ты сука только посмеешь мне сделать предложение быстрее меня, уебище"\n\nИ отдельно уточнил, что нельзя делать предложение так, как в увиденном видео.',cta:'К последней странице'},
 {type:'letter',kicker:'ДЛЯ ДАШИ',title:<>И небольшое<br/><em>письмецо в конце...</em></>,text:'',cta:''}
];
function Counter({ value, delay = 0 }) {
  const [number, setNumber] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setNumber(value); return; }
    let start;
    let frame;
    const tick = (time) => {
      start ??= time;
      const progress = Math.max(0, Math.min(1, (time - start - delay * 1000) / 1500));
      setNumber(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduce, delay]);
  return <span className={number < value && !reduce ? 'count is-counting' : 'count'}>{number.toLocaleString('ru-RU')}</span>;
}
function MessageStats({ scene }) {
  const reduce = useReducedMotion();
  const reveal = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : .45, delay: reduce ? 0 : delay, ease: [.16, 1, .3, 1] }
  });
  const metric = (value, label, delay) => <m.div className="message-stats__metric" {...reveal(delay)}>
    <span className="message-stats__value" aria-label={value.toLocaleString('ru-RU')}>
      <span aria-hidden="true"><Counter value={value} delay={delay}/></span>
    </span>
    <span className="message-stats__label">{label}</span>
  </m.div>;
  return <section className="message-stats">
    <div className="eyebrow"><TextReveal mode="words">{scene.kicker}</TextReveal></div>
    <h1><TextReveal mode="words">{scene.title}</TextReveal></h1>
    <m.div className="message-stats__total" {...reveal(.3)}>
      <span className="message-stats__total-number" aria-label="95 041"><span aria-hidden="true"><Counter value={95041} delay={.3}/></span></span>
      <span className="message-stats__label">сообщение</span>
    </m.div>
    <m.div className="message-stats__bar" aria-hidden="true"
      initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }}
      transition={{ duration: reduce ? 0 : .7, delay: reduce ? 0 : .65 }}>
      <span style={{ flex: 48535 }}/><span style={{ flex: 46506 }}/>
    </m.div>
    <div className="message-stats__split">
      {metric(48535, 'от меня', .65)}
      {metric(46506, 'от тебя', .8)}
    </div>
    <div className="message-stats__details">
      {metric(3690, 'со смехом', 1)}
      {metric(297, '"доброе утро"', 1.15)}
      {metric(102, '"спокойной ночи"', 1.3)}
      {metric(548, 'звонков', 1.45)}
    </div>
  </section>;
}
function StatDigits({ children }) {
  return String(children).split(/(\d+)/).map((part, index) =>
    /^\d+$/.test(part) ? <span className="reading-stats__digits" key={index}>{part}</span> : part
  );
}

function ReadingStats({ rows }) {
  const reduce = useReducedMotion();
  return <div className="reading-stats">
    {rows.map(([lead, detail], index) => <m.div key={lead} className="reading-stats__row"
      initial={reduce ? false : { opacity: 0, y: 9 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : .4, delay: reduce ? 0 : .45 + index * .27, ease: [.16, 1, .3, 1] }}>
      <span className="reading-stats__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <p><strong><StatDigits>{lead}</StatDigits></strong><span className="reading-stats__detail"> - <StatDigits>{detail}</StatDigits></span></p>
    </m.div>)}
  </div>;
}

function FrequentMessages({ phrases }) {
  const reduce = useReducedMotion();
  return <table className="frequent-messages" aria-label="Частые сообщения">
    <tbody>{Array.from({ length: Math.ceil(phrases.length / 2) }, (_, row) =>
      <tr key={row}>{phrases.slice(row * 2, row * 2 + 2).map((phrase, column) =>
        <m.td key={phrase} initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : .42, delay: reduce ? 0 : .4 + (row * 2 + column) * .14, ease: [.16, 1, .3, 1] }}>
          {'"' + phrase + '"'}
        </m.td>
      )}</tr>
    )}</tbody>
  </table>;
}

function Scene({ scene, index, go, direction, artChanged, onVideoPlayingChange }) {
  const isPresent = useIsPresent();
  const scrollable = scene.type === "month" || scene.type === "letter";
  const [revealed, setRevealed] = useState(false);
  const [callsReady, setCallsReady] = useState(false);
  const touchStart = useRef(null);
  const scrollRef = useRef(null);
  const wheelGesture = useRef(null);
  const monthPull = useRef(null);
  const contentRef = useRef(null);
  const artRef = useRef(null);
  const wordRef = useRef(null);
  const wordVisible = useInView(wordRef, { root: scrollRef, once: true, amount: .3 });
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const dragScale = useMotionValue(1);
  const smoothX = useSpring(dragX, { stiffness: 170, damping: 23, mass: .8 });
  const smoothY = useSpring(dragY, { stiffness: 190, damping: 24, mass: .78 });
  const smoothScale = useSpring(dragScale, { stiffness: 260, damping: 26, mass: .65 });
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (scrollable && el) {
      el.scrollTop = direction < 0 ? el.scrollHeight - el.clientHeight : 0;
    }
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!scrollable || !el) return;
    function preventBoundaryScroll(event) {
      if (event.target instanceof Element && event.target.closest('.month-gallery')) return;
      const start = touchStart.current;
      if (!start || !event.touches[0]) return;
      const delta = event.touches[0].clientY - start.lastY;
      const atTop = el.scrollTop <= 2;
      const atBottom = el.scrollHeight - el.clientHeight - el.scrollTop <= 2;
      if ((atTop && delta > 0) || (atBottom && delta < 0) || monthPull.current) {
        if (event.cancelable) event.preventDefault();
      }
    }
    el.addEventListener("touchmove", preventBoundaryScroll, { passive: false });
    return () => el.removeEventListener("touchmove", preventBoundaryScroll);
  }, [scrollable]);

  useMotionValueEvent(smoothX, 'change', value => {
    if (!reduce && artRef.current) artRef.current.style.translate = `${-value * .6}px ${-smoothY.get() * .45}px`;
  });
  useMotionValueEvent(smoothY, 'change', value => {
    if (reduce) return;
    if (contentRef.current) contentRef.current.style.translate = `0 ${value}px`;
    if (artRef.current) artRef.current.style.translate = `${-smoothX.get() * .6}px ${-value * .45}px`;
    if (wordRef.current) wordRef.current.style.translate = `0 ${value}px`;
  });
  useMotionValueEvent(smoothScale, 'change', value => {
    if (!reduce && contentRef.current) contentRef.current.style.scale = String(value);
  });

  function release() {
    touchStart.current = null;
    monthPull.current = null;
    dragX.set(0);
    dragY.set(0);
    dragScale.set(1);
  }
  function handleTouchStart(event) {
    const touch = event.changedTouches[0];
    const el = scrollRef.current;
    monthPull.current = null;
    touchStart.current = { x: touch.clientX, y: touch.clientY, lastY: touch.clientY, top: el?.scrollTop ?? 0, bottom: el ? Math.max(0, el.scrollHeight - el.clientHeight - el.scrollTop) : 0 };
    if (!reduce && !scrollable) dragScale.set(.992);
  }
  function handleTouchMove(event) {
    const start = touchStart.current;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const resist = (distance, limit) => Math.sign(distance) * limit * (1 - Math.exp(-Math.abs(distance) / 140));
    if (scrollable) {
      const el = scrollRef.current;
      if (!el) return;
      const delta = touch.clientY - start.lastY;
      const atTop = el.scrollTop <= 2;
      const atBottom = el.scrollHeight - el.clientHeight - el.scrollTop <= 2;
      let pull = monthPull.current;
      if (!pull) {
        const edge = atTop && delta > 0 ? "top" : atBottom && delta < 0 ? "bottom" : null;
        if (edge) pull = monthPull.current = { edge, origin: start.lastY, distance: 0 };
      }
      if (pull) {
        pull.distance = touch.clientY - pull.origin;
        if ((pull.edge === "top" && pull.distance <= 0) || (pull.edge === "bottom" && pull.distance >= 0)) {
          monthPull.current = null;
          dragY.set(0);
          dragScale.set(1);
        } else if (!reduce) {
          dragY.set(resist(pull.distance, 34));
          dragScale.set(1 - Math.min(.012, Math.abs(pull.distance) * .000045));
        }
      }
      start.lastY = touch.clientY;
      return;
    }
    if (reduce) return;
    dragX.set(resist(dx, 15));
    dragY.set(resist(dy, 29));
    dragScale.set(1 - Math.min(.012, Math.abs(dy) * .000045));
  }
  function handleTouchEnd(event) {
    if (!touchStart.current) return;
    const start = touchStart.current;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    const pull = monthPull.current;
    const pullDistance = pull ? event.changedTouches[0].clientY - pull.origin : 0;
    release();
    if (!isPresent || (scene.type === 'calls' && !callsReady)) return;
    if (scrollable) {
      const el = scrollRef.current;
      const atTop = el && el.scrollTop <= 2;
      const atBottom = el && el.scrollHeight - el.clientHeight - el.scrollTop <= 2;
      const forward = pull?.edge === "bottom" && pullDistance < -55 && atBottom;
      const backward = pull?.edge === "top" && pullDistance > 55 && atTop;
      if (!forward && !backward) return;
      if (forward && scene.type === 'letter') return;
      if (Math.abs(dy) <= Math.abs(dx) * 1.2) return;
      if (forward && index >= scenes.length - 1) return;
      if (backward && index === 0) return;
      go(index + (forward ? 1 : -1), forward ? 1 : -1);
      return;
    }
    if (Math.abs(dy) <= 55 || Math.abs(dy) <= Math.abs(dx) * 1.2) return;
    if (dy < 0) {
      if (scene.type === 'quiz' || index >= scenes.length - 1) return;
      go(index + 1, 1);
    } else {
      go(Math.max(0, index - 1), -1);
    }
  }

  function handleMonthWheel(event) {
    if (!scrollable || !isPresent || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
    const el = scrollRef.current;
    if (!el) return;
    const now = performance.now();
    if (now - lastWheelNavigation < 700 || !event.deltaY) return;
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientHeight : 1);
    let gesture = wheelGesture.current;
    if (!gesture || now - gesture.time > 220 || Math.sign(delta) !== gesture.sign) {
      const edge = delta > 0 ? el.scrollHeight - el.clientHeight - el.scrollTop <= 2 : el.scrollTop <= 2;
      gesture = { time: now, sign: Math.sign(delta), edge, distance: 0 };
      wheelGesture.current = gesture;
    }
    gesture.time = now;
    if (!gesture.edge) return;
    gesture.distance += Math.abs(delta);
    if (gesture.distance > 90) {
      if (gesture.sign > 0 && scene.type === 'letter') return;
      wheelGesture.current = null;
      lastWheelNavigation = now;
      const next = index + gesture.sign;
      if (next >= 0 && next < scenes.length) go(next, gesture.sign);
    }
  }

  let text = scene.text;
  if (scene.type === 'quiz' && revealed) text = '4 февраля — 1 832 сообщения. Апрель стал самым активным месяцем: 11 786 сообщений.';
  const pageMotion = {
    enter: {},
    active: {},
    exit: { transition: { duration: reduce ? .1 : .3 } }
  };
  const contentMotion = {
    enter: scene.type === "month" && scene.month <= 1 && !reduce
      ? { opacity: 0, y: direction * 8 } : { opacity: 1, y: 0 },
    active: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : .38, ease: [.16, 1, .3, 1] } },
    exit: dir => ({ opacity: 0, y: reduce ? 0 : -dir * 8, transition: { duration: reduce ? .1 : .22, ease: [.45, 0, .55, 1] } })
  };

  return <m.main ref={scrollRef} tabIndex={scrollable ? 0 : undefined} onWheel={handleMonthWheel} aria-hidden={isPresent ? undefined : true} className={'scene scene--' + scene.type + (scene.type === 'month' ? ' month-' + scene.month : '')}
    custom={direction} variants={pageMotion} initial="enter" animate="active" exit="exit"
    onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} onTouchCancel={release}>
    {scene.type === "letter" && <FinalHeart scrollRef={scrollRef}/>}
    {!["intro", "start", "letter"].includes(scene.type) && <SceneArt type={scene.type} month={scene.month} variant={scene.kicker} artRef={artRef} artChanged={artChanged}/>}
    <m.div ref={contentRef} className="scene-content" custom={direction} variants={contentMotion}>
      {scene.type !== 'month' && scene.type !== 'stat' && scene.type !== 'stats' && scene.type !== 'peak' && scene.type !== 'letter' && <div className="eyebrow"><TextReveal mode="words">{scene.type === "cover" ? <>конец страданий<span className="cover-aside">(недолго)</span></> : scene.kicker}</TextReveal></div>}
      {scene.type === 'letter' ? <FinalLetter scene={scene} scrollRef={scrollRef}/> : scene.type === 'little' ? <section className="little-page"><h1><TextReveal mode="words">{scene.title}</TextReveal></h1><FrequentMessages phrases={scene.phrases}/></section> : scene.type === 'calls' ? <CallGuess title={scene.title} onReady={setCallsReady}/> : scene.type === 'stats' ? <MessageStats scene={scene}/> : scene.type === 'stat' ? <div className="reading-stat-page">
        <p className="reading-stat-page__aside"><TextReveal mode="words">{scene.title}</TextReveal></p>
        <h1><TextReveal mode="words">количество</TextReveal></h1>
        <div className="reading-stat-page__total"><Counter value={95041}/><span>сообщений</span></div>
        <ReadingStats rows={scene.rows}/>
      </div> : scene.type === 'month' ? <div className="month-story">
        <h1><TextReveal mode={["cover", "intro", "start"].includes(scene.type) ? "lines" : "words"}>{scene.title}</TextReveal></h1>
        <EditorialText text={text} type="month" month={scene.month} className="month-story__text"/>
      </div> : <>
        <h1><TextReveal mode={["cover", "intro", "start"].includes(scene.type) ? "lines" : "words"}>{scene.title}</TextReveal></h1>
        {["intro", "start"].includes(scene.type) && <SceneArt type={scene.type} month={scene.month} variant={scene.kicker} artRef={artRef} artChanged={artChanged}/>}
        <EditorialText key={String(revealed)} text={text} type={scene.type} month={scene.month} revealed={revealed}/>
      </>}
      {scene.type === 'quiz' && <MonthQuiz months={months} onNext={() => go(index + 1, 1)}/>}
      {scene.type === 'month' && <MonthGallery month={scene.month} onVideoPlayingChange={onVideoPlayingChange}/>}
    </m.div>
    {scene.type === 'month' && <m.aside ref={wordRef} className="month-word" aria-label="Слово месяца" style={{ visibility: isPresent ? "visible" : "hidden" }}
      initial="hidden" animate={wordVisible ? "visible" : "hidden"} exit="exit"
      variants={{
        hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 8 },
        visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : .38, ease: [.16, 1, .3, 1] } },
        exit: { opacity: 0 }
      }}>
      <div className="month-word__term">
        <span className="month-word__label">Слово месяца</span>
        <span className="month-word__word">«{scene.word}»</span>
      </div>
      <span className="month-word__count" aria-label={scene.wordCount + ' ' + times(scene.wordCount)}>
        <span aria-hidden="true">{wordVisible ? <Counter value={scene.wordCount}/> : scene.wordCount} {times(scene.wordCount)}</span>
      </span>
    </m.aside>}
  </m.main>;
}

function Backdrop({ palette, className }) {
  const reduce = useReducedMotion();
  const duration = reduce ? 0 : .65;
  return <div className="site-backdrop" aria-hidden="true">
    <AnimatePresence initial={false}>
      <m.div key={palette} className={'backdrop-layer ' + className}
        exit={{ opacity: 1, transition: { duration: 0, delay: duration + .04 } }}>
        <m.div className="backdrop-layer__color" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration, ease: [.45, 0, .55, 1] }}/>
      </m.div>
    </AnimatePresence>
  </div>;
}

function MonthIndicator({ month, direction }) {
  const reduce = useReducedMotion();
  const number = String(month + 1).padStart(2, '0');
  const digitMotion = {
    enter: dir => ({ opacity: reduce ? 1 : 0, y: reduce ? 0 : dir * 9 }),
    active: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : .3, ease: [.16, 1, .3, 1] } },
    exit: dir => ({ opacity: 0, y: reduce ? 0 : -dir * 9, transition: { duration: reduce ? 0 : .18 } })
  };
  return <m.div className={'month-indicator month-' + month}
    initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    transition={{ duration: reduce ? 0 : .2 }}>
    <span className="month-indicator__accessible">{months[month]} 2026</span>
    <div className="month-indicator__date" aria-hidden="true">
      <span>хх.</span>
      <span className="month-indicator__digits">
        <AnimatePresence mode="sync" initial={false} custom={direction}>
          <m.span key={number} custom={direction} variants={digitMotion} initial="enter" animate="active" exit="exit">{number}</m.span>
        </AnimatePresence>
      </span>
      <span>.2026</span>
    </div>
  </m.div>;
}

function WelcomeNote({ onDismiss, startMusic }) {
  const dialogRef = useRef(null);
  const [closing, setClosing] = useState(false);
  const [soundAllowed, setSoundAllowed] = useState(false);
  const [starting, setStarting] = useState(false);
  const [soundError, setSoundError] = useState(false);
  async function closeNote() {
    if (closing || starting) return;
    if (soundAllowed) {
      setStarting(true);
      setSoundError(false);
      try {
        await startMusic();
      } catch {
        setSoundError(true);
        return;
      } finally {
        setStarting(false);
      }
    }
    setClosing(true);
  }
  useEffect(() => {
    if (!closing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(onDismiss, reduced ? 0 : 240);
    return () => window.clearTimeout(timer);
  }, [closing, onDismiss]);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      dialog.querySelector("#welcome-title")?.focus({ preventScroll: true });
      dialog.scrollTop = 0;
    }
  }, []);
  return <dialog ref={dialogRef} className={"welcome-note" + (closing ? " welcome-note--closing" : "")} aria-labelledby="welcome-title"
    onCancel={event => { event.preventDefault(); setClosing(true); }}>
    <div className="welcome-note__inner">
      <div className="welcome-note__seal" aria-hidden="true">✦</div>
      <p className="welcome-note__label" id="welcome-title" tabIndex={-1}>Записка для тебя</p>
      <div className="welcome-note__text">
        <p>Ета мой тебе мини подарочек в качестве того, что я не умею делать открытки. Решил так сказать запариться в темке которой шарю... Я оч надеюсь что тебе такое зайдет и ты не подумаешь что я ебланчик какойта тупой блин.</p>
        <p><strong>СРАЗУ ПРЕДУПРЕЖУ ЧТО САЙТ НЕ НЕЙРОСЛОП!!!!!!</strong> иишку я чуууутчут юзал, и то скорее для консультации, в тех и визуальной части я выложился как мог, во время разработки сам многому начился, ну и применил все свои навыки.</p>
        <p>лан читай чекай чо сделал(хуету глупую боже)</p>
      </div>
      <label className="welcome-note__sound">
        <input type="checkbox" checked={soundAllowed} onChange={event => { setSoundAllowed(event.target.checked); setSoundError(false); }} disabled={starting || closing}/>
        <span>Разрешить музыку</span>
      </label>
      {soundError && <p className="welcome-note__error" role="status">Не удалось включить музыку. Попробуй ещё раз или сними галочку.</p>}
      <button type="button" className="welcome-note__button" onClick={closeNote} disabled={closing || starting}>Закрыть <span aria-hidden="true">×</span></button>
    </div>
  </dialog>;
}

function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [page, setPage] = useState({ index: 0, direction: 1 });
  function go(index, direction) {
    setPage(previous => {
      if (!Number.isInteger(index) || index < 0 || index >= scenes.length) return previous;
      if (index === previous.index || index !== previous.index + direction) return previous;
      if (previous.index === scenes.length - 1 && direction > 0) return previous;
      const before = scenes[previous.index];
      const after = scenes[index];
      const artChanged = getSceneArtworkUrls(before.type, before.month, before.kicker).join('|') !== getSceneArtworkUrls(after.type, after.month, after.kicker).join('|');
      return { index, direction, artChanged };
    });
  }
  useEffect(() => {
    const updateVisibility = () => document.documentElement.toggleAttribute('data-page-hidden', document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);
  useEffect(() => {
    const preload = () => {
      for (let offset = 1; offset <= 2; offset++) {
        const next = scenes[page.index + offset];
        if (!next) continue;
        for (const url of getSceneArtworkUrls(next.type, next.month, next.kicker)) prepareArtwork(url);
      }
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(preload, 300);
    return () => window.clearTimeout(id);
  }, [page.index]);
  const current = scenes[page.index];
  const afterMonths = page.index >= scenes.findIndex(scene => scene.type === 'stat');
  const trackIndex = current.type === 'letter' ? 2 : afterMonths ? 1 : 0;
  const [videoPlaying, setVideoPlaying] = useState(false);
  const { openingRef, middleRef, finalRef, startMusic } = useSoundtrack(trackIndex, videoPlaying);
  const backdropClass = 'scene--' + current.type + (current.type === 'month' ? ' month-' + current.month : '');
  return <LazyMotion features={domAnimation}>
    <audio ref={openingRef} src={assetPath('audio/its-going-down-now.ogg')} preload="none" loop/>
    <audio ref={middleRef} src={assetPath('audio/something-about-you.ogg')} preload="none" loop/>
    <audio ref={finalRef} src={assetPath('audio/saline-solution.ogg')} preload="none" loop/>
    <Backdrop palette={current.type + (current.type === "month" ? "-" + current.month : "")} className={backdropClass}/>
    <AmbientParticles month={current.type === "month" ? current.month : null}/>
    <AnimatePresence>{current.type === "month" && <MonthIndicator key="month-indicator" month={current.month} direction={page.direction}/>}</AnimatePresence>
    <AnimatePresence mode="sync" custom={page.direction}>
    <Scene key={page.index} index={page.index} direction={page.direction} artChanged={page.artChanged !== false} scene={scenes[page.index]} go={go} onVideoPlayingChange={setVideoPlaying}/>
  </AnimatePresence>
    {welcomeOpen && <WelcomeNote startMusic={startMusic} onDismiss={() => setWelcomeOpen(false)}/>}
  </LazyMotion>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
