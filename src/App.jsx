import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Heart, Moon, Music2, Pause, Play, Sun, Volume2, VolumeX, Sparkles, Star } from 'lucide-react'
import { memories, gallery } from './content'

const scenes = [
  { id: 'welcome', type: 'welcome', label: 'НАЧАЛО' },
  { id: 'intro', type: 'intro', label: 'ПРЕДИСЛОВИЕ' },
  ...memories.map((memory, index) => ({ id: `month-${index}`, type: 'memory', label: memory.month, memory, index })),
  { id: 'gallery', type: 'gallery', label: 'ФОТОПЛЁНКА' },
  { id: 'numbers', type: 'numbers', label: 'В ЦИФРАХ' },
  { id: 'letter', type: 'letter', label: 'ПИСЬМО' },
]

const flight = {
  enter: (direction) => ({ opacity: 0, scale: direction > 0 ? .82 : 1.12, x: direction > 0 ? 90 : -90, y: 28, rotate: direction > 0 ? 2 : -2, filter: 'blur(12px)' }),
  center: { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, filter: 'blur(0px)', transition: { duration: .78, ease: [0.22, 1, 0.36, 1] } },
  exit: (direction) => ({ opacity: 0, scale: direction > 0 ? 1.14 : .86, x: direction > 0 ? -70 : 70, y: -18, rotate: direction > 0 ? -2 : 2, filter: 'blur(10px)', transition: { duration: .48, ease: [0.7, 0, 0.84, 0] } }),
}

function SceneLabel({ children }) {
  return <div className="scene-label"><span>✳</span>{children}</div>
}

function App() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [theme, setTheme] = useState('light')
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)
  const scene = scenes[index]
  const progress = ((index + 1) / scenes.length) * 100

  const go = (next) => {
    const target = Math.max(0, Math.min(scenes.length - 1, next))
    if (target === index) return
    setDirection(target > index ? 1 : -1)
    setIndex(target)
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (musicOn) {
      audio.pause()
      setMusicOn(false)
    } else {
      try { await audio.play(); setMusicOn(true) } catch { setMusicOn(false) }
    }
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); go(index + 1) }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); go(index - 1) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index])

  const toggleTheme = () => setTheme(value => value === 'light' ? 'dark' : 'light')

  return (
    <main className={`experience theme-${theme}`}>
      <audio ref={audioRef} src="./music/our-song.mp3" loop onPause={() => setMusicOn(false)} onPlay={() => setMusicOn(true)} />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="experience-top">
        <div className="experience-brand">our<span>year</span><i>·</i></div>
        <div className="top-meta">ЛИЧНЫЙ АРХИВ <span>2026</span></div>
        <div className="top-actions">
          <button className="icon-control" onClick={toggleTheme} aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'} title={theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}>{theme === 'light' ? <Moon size={16}/> : <Sun size={16}/>}</button>
          <button className={`sound-control ${musicOn ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={musicOn ? 'Остановить музыку' : 'Включить музыку'}>{musicOn ? <Pause size={14}/> : <Play size={14}/>}<span>{musicOn ? 'ПАУЗА' : 'МУЗЫКА'}</span><i className="sound-wave"><b/><b/><b/></i></button>
        </div>
      </header>

      <div className="scene-stage">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section key={scene.id} className={`scene scene-${scene.type}`} custom={direction} variants={flight} initial="enter" animate="center" exit="exit">
            {scene.type === 'welcome' && <Welcome onNext={() => go(1)} theme={theme} toggleTheme={toggleTheme} musicOn={musicOn} toggleMusic={toggleMusic}/>}
            {scene.type === 'intro' && <Intro />}
            {scene.type === 'memory' && <Memory memory={scene.memory} index={scene.index}/>}
            {scene.type === 'gallery' && <Gallery />}
            {scene.type === 'numbers' && <Numbers />}
            {scene.type === 'letter' && <Letter />}
          </motion.section>
        </AnimatePresence>
      </div>

      <footer className="experience-bottom">
        <button className="back-control" onClick={() => go(index - 1)} disabled={index === 0}><ArrowLeft size={15}/><span>НАЗАД</span></button>
        <div className="progress-wrap">
          <div className="progress-caption"><span>{String(index + 1).padStart(2, '0')} <i>/</i> {String(scenes.length).padStart(2, '0')}</span><span>{scene.label}</span></div>
          <div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${progress}%` }} transition={{ duration: .55, ease: 'easeOut' }}/></div>
        </div>
        <button className="next-control" onClick={() => go(index + 1)} disabled={index === scenes.length - 1}><span>{index === scenes.length - 1 ? 'КОНЕЦ' : 'ДАЛЬШЕ'}</span><ArrowRight size={15}/></button>
      </footer>
    </main>
  )
}

function Welcome({ onNext, theme, toggleTheme, musicOn, toggleMusic }) {
  return <div className="welcome-layout">
    <div className="welcome-copy">
      <SceneLabel>НЕБОЛЬШОЕ ПУТЕШЕСТВИЕ В 2026</SceneLabel>
      <h1>Год, который<br/><em>стал нашим.</em></h1>
      <p>Небольшая история о больших чувствах.<br/>Собранная из моментов, слов и всего нашего.</p>
      <button className="journey-button" onClick={onNext}><span>НАЧАТЬ ПУТЕШЕСТВИЕ</span><ArrowRight size={17}/></button>
    </div>
    <div className="welcome-side">
      <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
      <div className="welcome-heart"><Heart size={42} strokeWidth={1}/></div>
      <div className="welcome-note note-top">a little time capsule</div>
      <div className="welcome-note note-bottom">made with love · 2026</div>
      <div className="welcome-sticker">YOU<br/><span>&</span><br/>ME</div>
    </div>
    <div className="welcome-settings">
      <span className="settings-title">ПЕРЕД НАЧАЛОМ</span>
      <button onClick={toggleMusic} className="setting-item"><span className="setting-icon">{musicOn ? <Volume2 size={16}/> : <VolumeX size={16}/>}</span><span><b>Фоновая музыка</b><small>{musicOn ? 'Включена' : 'Выключена · включается по желанию'}</small></span><i className={musicOn ? 'setting-switch on' : 'setting-switch'}/></button>
      <button onClick={toggleTheme} className="setting-item"><span className="setting-icon">{theme === 'light' ? <Sun size={16}/> : <Moon size={16}/>}</span><span><b>Оформление</b><small>{theme === 'light' ? 'Светлая тема' : 'Тёмная тема'}</small></span><i className={theme === 'dark' ? 'setting-switch on' : 'setting-switch'}/></button>
    </div>
    <div className="welcome-footnote"><span>ДЛЯ ДАШИ</span><span>ЛИСТАЙ В СВОЁМ ТЕМПЕ ↗</span></div>
  </div>
}

function Intro() {
  return <div className="content-scene intro-scene">
    <SceneLabel>ПРЕДИСЛОВИЕ · 01</SceneLabel>
    <div className="intro-layout"><div><p className="overline">ЕСЛИ БЫ ГОД БЫЛ КНИГОЙ</p><h2>Некоторые годы<br/>просто проходят.<br/><em>Этот хочется<br/>сохранить.</em></h2></div><div className="intro-aside"><div className="quote-mark">“</div><p>Здесь собраны кусочки нашего года — большие события, случайные фотографии, смешные детали и всё то, из чего складывается «мы».</p><span className="handwritten">с любовью ♡</span></div></div>
    <div className="scene-decoration">OUR<br/>STORY</div>
  </div>
}

function Memory({ memory, index }) {
  return <div className="content-scene memory-scene">
    <SceneLabel>ГЛАВА {String(index + 1).padStart(2, '0')} · {memory.month}</SceneLabel>
    <div className="memory-scene-grid">
      <div className="memory-date">{memory.date}<span>2026</span></div>
      <div className="memory-main"><p className="overline">ОДИН МЕСЯЦ НАШЕЙ ИСТОРИИ</p><h2>{memory.title.split(' ').slice(0, -1).join(' ')} <em>{memory.title.split(' ').slice(-1)}</em></h2><p className="memory-description">{memory.note}</p><div className="memory-caption"><Sparkles size={15}/> Место для настоящего воспоминания</div></div>
      <div className={`memory-illustration illustration-${index % 4}`}><div className="illustration-inner">{index % 3 === 0 ? <Heart size={54}/> : index % 3 === 1 ? <Star size={52}/> : <Sparkles size={54}/>}<span>{memory.month.slice(0,3)}</span></div><small>№ {String(index + 1).padStart(2,'0')} / 12</small></div>
    </div>
    <div className="memory-bottom-note">КАЖДЫЙ МЕСЯЦ — ЧАСТЬ НАШЕЙ ИСТОРИИ</div>
  </div>
}

function Gallery() {
  return <div className="content-scene gallery-scene"><SceneLabel>ФОТОПЛЁНКА · 14</SceneLabel><div className="gallery-scene-head"><h2>Моменты,<br/><em>которые остаются.</em></h2><p>У некоторых воспоминаний<br/>есть своё изображение.</p></div><div className="mini-gallery">{gallery.map((photo, i) => <div className={`mini-photo ${photo.className}`} key={photo.symbol}><div className="mini-photo-art"><span>✳</span><small>{photo.symbol}</small></div><p>{photo.label}</p></div>)}</div></div>
}

function Numbers() {
  return <div className="content-scene numbers-scene"><SceneLabel>НАШ ГОД · В НЕСКОЛЬКИХ ЗНАКАХ</SceneLabel><div className="numbers-scene-head"><h2>Самое важное<br/><em>не измерить.</em></h2><p>А цифры и факты добавим,<br/>когда соберём наши истории.</p></div><div className="big-numbers"><div><strong>∞</strong><span>поводов выбрать тебя</span></div><div><strong>♡</strong><span>любимое уведомление</span></div><div><strong>1</strong><span>главный человек</span></div></div><div className="numbers-foot">SOME THINGS ARE BETTER LEFT UNCOUNTED</div></div>
}

function Letter() {
  return <div className="content-scene letter-scene"><div className="letter-card"><div className="letter-card-top"><span>ПОСЛЕДНЯЯ ГЛАВА</span><Heart size={17}/></div><p className="overline">ДЛЯ ТЕБЯ</p><h2>И напоследок —<br/><em>самое главное.</em></h2><p className="letter-copy">Здесь будет настоящее письмо Даше. Не шаблонное и не придуманное за тебя — напишем его вместе из твоих слов, ваших историй и всего, что хочется ей сказать.</p><div className="handwritten">твой человек ♡</div><div className="letter-flower">✳</div></div><p className="end-note">ЭТО НЕ КОНЕЦ ИСТОРИИ. ПРОСТО КОНЕЦ ЭТОЙ ГЛАВЫ.</p></div>
}

export default App
