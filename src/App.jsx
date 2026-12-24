import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowLeft, Moon, Pause, Play, Sun } from 'lucide-react'

const variants = {
  enter: (direction) => ({ opacity: 0, scale: direction > 0 ? .96 : 1.025, x: direction > 0 ? 30 : -30, filter: 'blur(6px)' }),
  center: { opacity: 1, scale: 1, x: 0, filter: 'blur(0px)', transition: { duration: .72, ease: [0.22, 1, .36, 1] } },
  exit: (direction) => ({ opacity: 0, scale: direction > 0 ? 1.025 : .96, x: direction > 0 ? -24 : 24, filter: 'blur(5px)', transition: { duration: .35 } }),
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
            {theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}
          </button>
          <button className={`setting-button music-button ${musicOn ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={musicOn ? 'Остановить музыку' : 'Включить музыку'} title={musicOn ? 'Остановить музыку' : 'Включить музыку'}>
            {musicOn ? <Pause size={16}/> : <Play size={16}/>}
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
      <div className="tree-art" aria-hidden="true"><TreeIllustration /></div>
      <span className="edge-label">A YEAR TO KEEP CLOSE</span>
    </div>
  )
}

function TreeIllustration() {
  const blossoms = Array.from({length:42},(_,i)=>({x:48+(i*73%465),y:58+(i*47%410),r:i%4===0?4:2.5}))
  return (
    <svg className="tree-svg" viewBox="0 0 560 690" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bark" x1="250" y1="300" x2="330" y2="680" gradientUnits="userSpaceOnUse"><stop stopColor="#78845B"/><stop offset=".52" stopColor="#46583A"/><stop offset="1" stopColor="#293F30"/></linearGradient>
        <radialGradient id="leaf"><stop stopColor="#9AA16B"/><stop offset="1" stopColor="#536A43"/></radialGradient>
      </defs>
      <g stroke="#394E36" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
        <path d="M286 664 C274 565 286 485 278 397 C271 313 281 243 267 173"/>
        <path d="M282 420 C224 363 174 306 126 237 C101 201 78 183 48 164"/>
        <path d="M281 363 C342 308 392 247 431 184 C450 154 477 137 510 126"/>
        <path d="M275 302 C220 251 197 201 182 144 C174 112 157 91 133 72"/>
        <path d="M279 255 C321 210 345 160 357 111 C365 82 386 62 412 48"/>
        <path d="M279 505 C224 471 179 437 128 393 C101 369 76 357 49 350"/>
        <path d="M283 470 C342 432 387 394 431 344 C456 315 485 306 514 301"/>
        <path d="M283 579 C236 553 199 533 160 510"/><path d="M286 584 C333 559 372 533 409 501"/>
      </g>
      <g stroke="#B6A77B" strokeWidth="3" strokeLinecap="round" opacity=".8">
        <path d="M286 655 C269 548 291 461 278 367 C268 285 282 220 266 171"/>
        <path d="M280 417 C218 354 165 292 124 236"/><path d="M284 364 C351 301 400 231 434 180"/>
        <path d="M278 300 C226 250 198 201 183 145"/><path d="M281 253 C326 205 347 157 358 111"/>
        <path d="M283 474 C345 432 392 390 433 343"/>
      </g>
      <g fill="url(#leaf)" stroke="#43583B" strokeWidth="2">
        <path d="M35 165 C14 123 46 78 91 83 C105 36 165 28 190 67 C235 49 269 81 259 123 C292 153 273 204 232 208 C212 250 155 249 131 218 C87 233 48 210 35 165Z"/>
        <path d="M153 104 C139 57 178 16 222 29 C252 -3 308 16 307 62 C351 84 345 136 307 156 C296 201 238 213 211 181 C166 184 136 148 153 104Z"/>
        <path d="M310 102 C306 54 349 24 390 42 C425 11 475 36 470 80 C510 102 502 151 465 170 C453 212 397 222 371 190 C329 192 298 151 310 102Z"/>
        <path d="M392 184 C393 138 437 112 475 132 C513 105 552 132 544 174 C570 209 548 252 509 259 C487 295 435 286 418 254 C379 253 362 214 392 184Z"/>
        <path d="M15 300 C1 255 35 220 76 230 C103 191 152 204 163 246 C205 258 211 306 178 330 C173 375 120 392 91 361 C49 372 16 344 15 300Z"/>
        <path d="M389 327 C382 282 421 252 460 267 C489 235 535 251 539 291 C575 319 555 364 519 376 C506 419 451 427 426 394 C386 397 364 363 389 327Z"/>
        <path d="M66 421 C52 380 87 349 126 360 C156 330 199 350 199 390 C235 415 218 459 182 471 C163 509 112 504 93 474 C56 474 40 448 66 421Z"/>
        <path d="M358 458 C350 415 388 385 426 399 C459 368 502 388 501 429 C537 454 518 499 480 510 C466 550 415 552 393 522 C356 524 333 489 358 458Z"/>
      </g>
      <g fill="#E9E1C5" opacity=".92">{blossoms.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r}/>)}</g>
      <g stroke="#D3C39A" strokeWidth="2" opacity=".8"><path d="M282 665 C245 672 225 681 203 685 M282 665 C309 675 340 682 363 686 M280 653 C266 676 257 681 244 689 M289 654 C301 675 314 682 330 690"/></g>
    </svg>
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
