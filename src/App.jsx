import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowLeft, Moon, Music2, Pause, Play, Sun } from 'lucide-react'

const variants = {
  enter: (direction) => ({ opacity: 0, scale: direction > 0 ? .94 : 1.035, x: direction > 0 ? 44 : -44, filter: 'blur(8px)' }),
  center: { opacity: 1, scale: 1, x: 0, filter: 'blur(0px)', transition: { duration: .78, ease: [0.22, 1, .36, 1] } },
  exit: (direction) => ({ opacity: 0, scale: direction > 0 ? 1.035 : .94, x: direction > 0 ? -34 : 34, filter: 'blur(7px)', transition: { duration: .42, ease: [0.7, 0, .84, 0] } }),
}

export default function App() {
  const [scene, setScene] = useState(0)
  const [direction, setDirection] = useState(1)
  const [theme, setTheme] = useState('light')
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)
  const touchStart = useRef(null)

  const go = (next) => {
    const target = Math.max(0, Math.min(1, next))
    if (target === scene) return
    setDirection(target > scene ? 1 : -1)
    setScene(target)
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (musicOn) audio.pause()
    else { try { await audio.play() } catch { setMusicOn(false) } }
  }

  useEffect(() => {
    const onKey = (event) => {
      if (['ArrowRight', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); go(1) }
      if (['ArrowLeft', 'PageUp', 'Escape'].includes(event.key)) { event.preventDefault(); go(0) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [scene])

  return (
    <main className={`site theme-${theme}`} onTouchStart={(e) => { touchStart.current = e.touches[0].clientX }} onTouchEnd={(e) => {
      if (touchStart.current == null) return
      const delta = e.changedTouches[0].clientX - touchStart.current
      if (Math.abs(delta) > 65) go(delta < 0 ? 1 : 0)
      touchStart.current = null
    }}>
      <audio ref={audioRef} src="./music/our-song.mp3" loop onPlay={() => setMusicOn(true)} onPause={() => setMusicOn(false)} />
      <div className="paper-grain" aria-hidden="true" />
      <header className="toolbar">
        <a className="signature" href="#home" onClick={(e) => { e.preventDefault(); go(0) }}>наша история<span>✳</span></a>
        <div className="settings">
          <button className="setting-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Переключить тему" title="Сменить тему">
            {theme === 'light' ? <Moon size={16}/> : <Sun size={16}/>}
          </button>
          <button className={`music-button ${musicOn ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={musicOn ? 'Остановить музыку' : 'Включить музыку'}>
            {musicOn ? <Pause size={14}/> : <Play size={14}/>}<span>МУЗЫКА</span><i><b/><b/><b/></i>
          </button>
        </div>
      </header>

      <div className="scene-viewport">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section key={scene} className={`scene scene-${scene + 1}`} custom={direction} variants={variants} initial="enter" animate="center" exit="exit">
            {scene === 0 ? <Welcome onNext={() => go(1)} /> : <QuietScene onBack={() => go(0)} />}
          </motion.section>
        </AnimatePresence>
      </div>

      <footer className="navigation">
        <div className="progress"><span>0{scene + 1}</span><i/><span>02</span></div>
        <span className="footer-note">{scene === 0 ? 'ДЛЯ ДАШИ · 2026' : 'ПРОДОЛЖЕНИЕ СЛЕДУЕТ'}</span>
        {scene === 0
          ? <button className="nav-next" onClick={() => go(1)}>ДАЛЬШЕ <ArrowDownRight size={17}/></button>
          : <button className="nav-back" onClick={() => go(0)}><ArrowLeft size={16}/> НАЗАД</button>}
      </footer>
    </main>
  )
}

function Welcome({ onNext }) {
  return (
    <div className="welcome" id="home">
      <div className="welcome-text">
        <div className="overline"><span/> НЕБОЛЬШАЯ ИСТОРИЯ О НАС</div>
        <h1>Год,<br/><em>который</em><br/>стал нашим.</h1>
        <p>Я собрал его по кусочкам<br/>и оставил здесь <span>♡</span></p>
        <button className="start-button" onClick={onNext}>перелистнуть <ArrowDownRight size={18}/></button>
      </div>
      <div className="drawing">
        <div className="drawing-shadow"/>
        <figure className="drawing-sheet">
          <img src="./dasha-trees.webp" alt="Два дерева по рисункам Даши, в мягкой графике на бумаге" />
          <figcaption><span>из Дашиного скетчбука</span><span>01 / 26</span></figcaption>
        </figure>
        <span className="pencil-note">оставим это здесь</span>
      </div>
      <span className="edge-label">A YEAR TO KEEP CLOSE</span>
    </div>
  )
}

function QuietScene({ onBack }) {
  return (
    <div className="quiet-scene">
      <div className="quiet-paper">
        <div className="quiet-meta"><span>02 / 02</span><span>ЕЩЁ ОДНА СТРАНИЦА</span></div>
        <div className="quiet-center"><span className="quiet-flower">✳</span></div>
        <div className="quiet-bottom"><span>ЗДЕСЬ БУДЕТ ПРОДОЛЖЕНИЕ</span><button onClick={onBack}><ArrowLeft size={14}/> НАЗАД</button></div>
      </div>
      <span className="quiet-orbit orbit-one"/><span className="quiet-orbit orbit-two"/>
    </div>
  )
}
