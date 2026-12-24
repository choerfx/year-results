import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Moon, Music2, Pause, Play, Sun, Volume2, VolumeX } from 'lucide-react'

const pageVariants = {
  initial: (direction) => ({ opacity: 0, scale: direction > 0 ? .9 : 1.08, x: direction > 0 ? 90 : -90, filter: 'blur(14px)', rotate: direction > 0 ? 1.5 : -1.5 }),
  animate: { opacity: 1, scale: 1, x: 0, filter: 'blur(0px)', rotate: 0, transition: { duration: .85, ease: [0.22, 1, .36, 1] } },
  exit: (direction) => ({ opacity: 0, scale: direction > 0 ? 1.1 : .9, x: direction > 0 ? -70 : 70, filter: 'blur(12px)', rotate: direction > 0 ? -1.5 : 1.5, transition: { duration: .48, ease: [.7, 0, .84, 0] } }),
}

export default function App() {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const [theme, setTheme] = useState('dark')
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)

  const navigate = (next) => {
    const target = Math.max(0, Math.min(1, next))
    if (target === page) return
    setDirection(target > page ? 1 : -1)
    setPage(target)
  }

  const toggleMusic = async () => {
    if (!audioRef.current) return
    if (musicOn) audioRef.current.pause()
    else { try { await audioRef.current.play() } catch { setMusicOn(false) } }
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') { event.preventDefault(); navigate(1) }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp' || event.key === 'Escape') { event.preventDefault(); navigate(0) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page])

  return (
    <main className={`world theme-${theme}`}>
      <audio ref={audioRef} src="./music/our-song.mp3" loop onPlay={() => setMusicOn(true)} onPause={() => setMusicOn(false)} />
      <div className="grain" />
      <div className="glow glow-a" /><div className="glow glow-b" />
      <header className="topbar">
        <div className="wordmark">little<span>archive</span><i>✳</i></div>
        <div className="top-controls">
          <button className="round-control" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Сменить тему" title="Сменить тему">{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <button className={`music-control ${musicOn ? 'active' : ''}`} onClick={toggleMusic}><span className="music-icon">{musicOn ? <Pause size={13}/> : <Play size={13}/>}</span><span>{musicOn ? 'ПАУЗА' : 'МУЗЫКА'}</span><i className="equalizer"><b/><b/><b/></i></button>
        </div>
      </header>

      <div className="stage">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section key={page} className={`page page-${page + 1}`} custom={direction} variants={pageVariants} initial="initial" animate="animate" exit="exit">
            {page === 0 ? <Welcome onNext={() => navigate(1)} /> : <Blank onBack={() => navigate(0)} />}
          </motion.section>
        </AnimatePresence>
      </div>

      <footer className="bottom-bar">
        <div className="page-count"><span>0{page + 1}</span><i />02</div>
        <div className="bottom-caption">{page === 0 ? 'ОДНА МАЛЕНЬКАЯ ИСТОРИЯ' : 'ПРОСТРАНСТВО ДЛЯ ПРОДОЛЖЕНИЯ'}</div>
        {page === 0
          ? <button className="next-button" onClick={() => navigate(1)}><span>ОТКРЫТЬ</span><ArrowUpRight size={17}/></button>
          : <button className="back-button" onClick={() => navigate(0)}><ArrowLeft size={16}/><span>НАЗАД</span></button>}
      </footer>
    </main>
  )
}

function Welcome({ onNext }) {
  return (
    <div className="welcome">
      <div className="welcome-copy">
        <div className="eyebrow"><span>✳</span> ДЛЯ ДАШИ · 2026</div>
        <h1>Год,<br/><em>который</em><br/>стал нашим.</h1>
        <div className="welcome-bottom">
          <p>собрала его по кусочкам<br/>и оставила здесь ♡</p>
          <button className="open-button" onClick={onNext} aria-label="Открыть следующую страницу"><ArrowUpRight size={22}/></button>
        </div>
      </div>
      <div className="art-wrap">
        <div className="art-halo" />
        <div className="art-paper"><img src="./dasha-tree.webp" alt="Рисунок Даши — собака в виде новогодней ёлки" /></div>
        <span className="art-index">рисунок № 01<br/>наш маленький символ</span>
        <span className="star-doodle star-one">✳</span><span className="star-doodle star-two">✴</span>
      </div>
      <div className="side-note">A YEAR TO KEEP<br/>CLOSE TO HEART</div>
    </div>
  )
}

function Blank({ onBack }) {
  return (
    <div className="blank-page">
      <div className="blank-orbit orbit-a" /><div className="blank-orbit orbit-b" />
      <div className="blank-paper">
        <div className="blank-paper-head"><span>02 / 02</span><span>THE NEXT PAGE</span></div>
        <div className="blank-mark">✳</div>
        <div className="blank-paper-foot"><span>ЗДЕСЬ БУДЕТ ПРОДОЛЖЕНИЕ</span><button onClick={onBack}><ArrowLeft size={14}/> ВЕРНУТЬСЯ</button></div>
      </div>
    </div>
  )
}
