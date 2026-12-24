import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Heart, Music2, Pause, Play, Sparkles, Star } from 'lucide-react'
import { memories, gallery } from './content'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } },
}

function SectionLabel({ children, number }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span><i /></div>
}

function App() {
  const [musicOn, setMusicOn] = useState(false)
  const [activeMemory, setActiveMemory] = useState(null)

  const toggleMusic = async () => {
    const audio = document.getElementById('our-song')
    if (!audio) return
    if (musicOn) {
      audio.pause()
      setMusicOn(false)
    } else {
      try {
        await audio.play()
        setMusicOn(true)
      } catch {
        setMusicOn(false)
      }
    }
  }

  return (
    <main>
      <audio id="our-song" src="/music/our-song.mp3" loop onPause={() => setMusicOn(false)} onPlay={() => setMusicOn(true)} />
      <nav className="topbar">
        <a className="wordmark" href="#top">o<span>u</span>r year<span className="wordmark-dot">.</span></a>
        <div className="nav-right"><span>ЛИЧНЫЙ АРХИВ · 2026</span><button className="music-button" onClick={toggleMusic}><span className="music-icon">{musicOn ? <Pause size={13}/> : <Play size={13}/>}</span>{musicOn ? 'ПАУЗА' : 'НАША ПЕСНЯ'}<span className={musicOn ? 'sound-bars playing' : 'sound-bars'}><i/><i/><i/></span></button></div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-topline"><span>АРХИВ НАШЕГО ГОДА</span><span>2026 — 20••</span></div>
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fadeUp}>
          <p className="eyebrow"><span className="eyebrow-star">✳</span> для одного очень важного человека</p>
          <h1>Год, который<br/><em>стал нашим.</em></h1>
          <p className="hero-description">365 дней, тысячи мелочей и целая вселенная<br className="desktop-break"/> внутри обычных моментов.</p>
          <a className="round-link" href="#intro" aria-label="Листать вниз"><ArrowDown size={18}/></a>
        </motion.div>
        <div className="hero-stamp"><span>made with</span><Heart size={15} fill="currentColor"/><span>love</span><small>№ 026</small></div>
        <div className="hero-bottom"><span>ОДНА ИСТОРИЯ</span><span>ДВЕ ГЛАВНЫЕ РОЛИ</span><span>БЕСКОНЕЧНО МНОГО МОМЕНТОВ</span></div>
        <div className="hero-scribble">you & me</div>
      </section>

      <section className="intro section-wrap" id="intro">
        <div className="intro-aside"><SectionLabel number="01">ПРЕДИСЛОВИЕ</SectionLabel><span className="vertical-note">СОБРАНО С ТЕПЛОМ · 2026</span></div>
        <motion.div className="intro-main" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} variants={fadeUp}>
          <p className="tiny-kicker">НЕБОЛЬШОЕ НАПОМИНАНИЕ</p>
          <h2>Некоторые годы<br/>просто проходят.<br/><em>Этот хочется сохранить.</em></h2>
          <p className="intro-text">Я собрал здесь кусочки нашего года — большие события, случайные фотографии, смешные детали и всё то, из чего складывается «мы». Листай не спеша. Это наша маленькая машина времени.</p>
          <div className="signature">с любовью <span>♡</span></div>
        </motion.div>
        <div className="intro-doodle"><Sparkles size={26}/><span>the little things<br/>are the big things</span></div>
      </section>

      <section className="memory-section section-wrap" id="memories">
        <div className="section-heading">
          <SectionLabel number="02">12 МЕСЯЦЕВ · ОДНА ИСТОРИЯ</SectionLabel>
          <div className="heading-row"><h2>По страницам<br/><em>нашего года.</em></h2><p>Каждый месяц — отдельная глава.<br/>Некоторые страницы ещё ждут<br/>свои фотографии и истории.</p></div>
        </div>
        <div className="timeline">
          {memories.map((item, index) => (
            <motion.button className={`memory-card ${index % 2 ? 'right' : 'left'} ${activeMemory === index ? 'selected' : ''}`} key={item.month} onClick={() => setActiveMemory(activeMemory === index ? null : index)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: (index % 2) * .06 }}>
              <span className="memory-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="memory-content"><span className="memory-month">{item.month} <i>·</i> {item.date}</span><strong>{item.title}</strong><span className="memory-note">{activeMemory === index ? 'Эта глава ждёт ваших настоящих деталей ✳' : item.note}</span><span className="memory-open">{activeMemory === index ? 'СВЕРНУТЬ' : 'ОТКРЫТЬ ГЛАВУ'} <ArrowUpRight size={12}/></span></span>
              <span className={`memory-art art-${index % 4}`}>{index % 3 === 0 ? <Heart size={23}/> : index % 3 === 1 ? <Star size={22}/> : <Sparkles size={23}/>}<small>{item.month.slice(0,3)}</small></span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="gallery-section">
        <div className="gallery-inner section-wrap">
          <SectionLabel number="03">МАЛЕНЬКАЯ ФОТОПЛЁНКА</SectionLabel>
          <div className="gallery-title"><h2>Моменты,<br/><em>которые остаются.</em></h2><p>Тут будут фотографии, которые<br/>говорят больше тысячи слов.</p></div>
          <div className="photo-grid">
            {gallery.map((photo, i) => <div className={`polaroid ${photo.className}`} key={photo.symbol}><div className="photo-placeholder"><span className="placeholder-cross">✳</span><span className="placeholder-number">{photo.symbol}</span><span className="placeholder-text">ВАШЕ ФОТО<br/>БУДЕТ ЗДЕСЬ</span><span className="placeholder-caption">2026 · OUR DAYS</span></div><div className="polaroid-caption">{photo.label}<span>♡</span></div></div>)}
          </div>
          <p className="gallery-footnote">* пока оставил здесь место для ваших любимых кадров</p>
        </div>
      </section>

      <section className="numbers-section section-wrap">
        <SectionLabel number="04">ЕСЛИ БЫ МОЖНО БЫЛО ПОСЧИТАТЬ</SectionLabel>
        <div className="numbers-heading"><h2>Самое важное<br/><em>не измерить.</em></h2><p>Цифры добавим, когда соберём наши факты.<br/>А пока — просто несколько напоминаний.</p></div>
        <div className="numbers-grid">
          <div><strong>∞</strong><span>поводов выбрать тебя</span></div>
          <div><strong>♡</strong><span>самое любимое уведомление</span></div>
          <div><strong>1</strong><span>человек, которому посвящён сайт</span></div>
        </div>
      </section>

      <section className="letter-section">
        <div className="letter-paper">
          <div className="letter-top"><span>05 / ПОСЛЕДНЯЯ СТРАНИЦА</span><Heart size={17}/></div>
          <p className="letter-kicker">ДЛЯ ТЕБЯ</p>
          <h2>И напоследок —<br/><em>самое главное.</em></h2>
          <p className="letter-placeholder">Здесь будет твоё настоящее письмо Даше. Не шаблонное и не придуманное за тебя — напишем его вместе из твоих слов, ваших историй и всего, что хочется ей сказать.</p>
          <div className="letter-sign">твой человек <span>♡</span></div>
          <div className="letter-flower">✳</div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top"><span>КОНЕЦ ЭТОГО АРХИВА</span><span>НАЧАЛО СЛЕДУЮЩЕЙ ГЛАВЫ ↗</span></div>
        <p>Сделано из <Heart size={13} fill="currentColor"/> и воспоминаний.</p>
        <a href="#top">НАВЕРХ ↑</a>
        <small>OUR YEAR · 2026</small>
      </footer>
    </main>
  )
}

export default App
