import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring } from 'framer-motion';
import './styles.css';

const months=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const scenes=[
 {type:'cover',kicker:'ОДИН ГОД ВМЕСТЕ',title:<>Каждый день<br/>стал <em>нашим.</em></>,text:'История, которую хочется прожить ещё раз',cta:'Открыть нашу историю'},
 {type:'intro',kicker:'ПЕРЕД ТЕМ КАК НАЧАТЬ',title:<>Это было<br/><em>наше время.</em></>,text:'Здесь будет предисловие — несколько слов о том, каким был этот год.',cta:'Дальше'},
 {type:'start',kicker:'С ЧЕГО ВСЁ НАЧАЛОСЬ',title:<>Однажды<br/><em>встретились.</em></>,text:'Место для истории о начале — добавим её, когда будут подробности.',cta:'К январю'},
 ...months.map((m,i)=>({type:'month',kicker:`хх.${String(i+1).padStart(2,'0')}.2026`,title:<>{m}<br/><em>наша глава.</em></>,text:'Здесь появятся ваши события, фотографии и воспоминания этого месяца.',cta:i===11?'К итогам года':'Следующий месяц',month:i})),
 {type:'stat',kicker:'ЦЕЛЫЙ ГОД В СООБЩЕНИЯХ',title:<><Counter value={95041}/><br/><em>сообщений.</em></>,text:'26 часов чтения · примерно 260 сообщений каждый день\n950 страниц переписки — почти три тома «Войны и мира»\nЕсли произнести каждое вслух — почти 79 часов разговора',cta:'Посмотреть активность'},
 {type:'quiz',kicker:'УГАДАЙКА',title:<>Какой месяц<br/>был <em>самым шумным?</em></>,text:'В каком месяце случился самый активный день?',cta:'Показать ответ'},
 {type:'peak',kicker:'САМЫЙ АКТИВНЫЙ ДЕНЬ',title:<>4 февраля<br/><em>1 832 сообщения</em></>,text:'А самый активный месяц — апрель: 11 786 сообщений.',cta:'Ещё немного цифр'},
 {type:'stats',kicker:'МАЛЕНЬКАЯ СТАТИСТИКА',title:<>Мы часто<br/><em>были на связи.</em></>,text:'95 041 сообщение · 48 535 от Саши · 46 506 от Даши\n3 690 со смехом · 297 «доброе утро» · 102 «спокойной ночи»\n548 звонков',cta:'Угадать время звонков'},
 {type:'calls',kicker:'ЕЩЁ ОДНА УГАДАЙКА',title:<>Сколько часов<br/><em>мы говорили?</em></>,text:'Передвинь ползунок и попробуй угадать.',cta:'Узнать ответ'},
 {type:'longcall',kicker:'ПОКА МЫ ГОВОРИЛИ',title:<>271 час<br/><em>40 минут.</em></>,text:'А самый длинный звонок длился 3 часа 49 минут 56 секунд — 11 июля.',cta:'Наши словечки'},
 {type:'little',kicker:'МЕЛОЧОВКА',title:<>Наш отдельный<br/><em>язык.</em></>,text:'«Ты дура» · «Саша!» · «АХАХАХА»\n«ХЗ ВАЩЕ» · «ОКЕ» · «Сто проц»\nНаблюдения из черновика — перед публикацией их стоит перепроверить.',cta:'К историям'},
 {type:'stories',kicker:'14–15 АВГУСТА',title:<>Письма<br/><em>в будущее.</em></>,text:'14 августа в 23:59 Саша предложил написать друг другу большие письма и открыть их через год. На следующий день уточнил: «напишешь письмо».\n\n4 октября Даша сообщила, что письмо ещё не написала.',cta:'Ещё история'},
 {type:'stories',kicker:'2 АПРЕЛЯ',title:<>Планы<br/><em>на жизнь.</em></>,text:'choerfx:\n«давай когда будем жить вместе заведем бычий цепень»\n\nНеобычная семейная мечта, ничего не скажешь.',cta:'Ещё история'},
 {type:'stories',kicker:'19 АПРЕЛЯ',title:<>Кто первый<br/><em>предложит?</em></>,text:'Саша написал Даше:\n«если ты сука только посмеешь мне сделать предложение быстрее меня, уебище»\n\nИ отдельно уточнил, что нельзя делать предложение так, как в увиденном видео.',cta:'К последней странице'},
 {type:'letter',kicker:'ДЛЯ ДАШИ',title:<>И напоследок<br/><em>самое важное.</em></>,text:'Здесь будет письмо Саши. Текст добавит автор.',cta:'В начало'}
];
function Counter({value}){const [n,setN]=useState(0);const reduce=useReducedMotion();useEffect(()=>{if(reduce){setN(value);return}let start;let id;const run=t=>{start??=t;const p=Math.min(1,(t-start)/1500);setN(Math.round(value*(1-Math.pow(1-p,3))));if(p<1)id=requestAnimationFrame(run)};id=requestAnimationFrame(run);return()=>cancelAnimationFrame(id)},[value,reduce]);return <span className="count">{n.toLocaleString('ru-RU')}</span>}
function Scene({scene,index,go}){
 const [revealed,setRevealed]=useState(false);const [guess,setGuess]=useState(500);const touchStart=useRef(null);const contentRef=useRef(null);const dragY=useMotionValue(0);const dragScale=useMotionValue(1);const smoothY=useSpring(dragY,{stiffness:190,damping:27,mass:.78});const smoothScale=useSpring(dragScale,{stiffness:260,damping:29,mass:.65});const reduce=useReducedMotion();
 useMotionValueEvent(smoothY,'change',value=>contentRef.current?.style.setProperty('--swipe-y',`${value}px`));useMotionValueEvent(smoothScale,'change',value=>contentRef.current?.style.setProperty('--swipe-scale',String(value)));
 useEffect(()=>{setRevealed(false);setGuess(500)},[index]);
 let text=scene.text;if(scene.type==='quiz'&&revealed)text='4 февраля — 1 832 сообщения. Апрель стал самым активным месяцем: 11 786 сообщений.';if(scene.type==='calls')text=revealed?'271 час 40 минут 13 секунд — это примерно 11,3 дня непрерывного разговора.':'Передвинь ползунок и попробуй угадать.';
 const pageMotion={enter:{opacity:0},active:{opacity:1,transition:{duration:reduce?.12:.48,ease:[.45,0,.55,1]}},exit:{opacity:0,transition:{duration:reduce?.1:.48,ease:[.45,0,.55,1]}}};
 return <motion.main className={`scene scene--${scene.type} ${scene.type==='month'?`month-${scene.month}`:''}`} variants={pageMotion} initial="enter" animate="active" exit="exit"
  onTouchStart={e=>{touchStart.current={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};dragScale.set(.995)}} onTouchMove={e=>{if(!touchStart.current)return;const dy=e.changedTouches[0].clientY-touchStart.current.y;const resisted=Math.sign(dy)*24*(1-Math.exp(-Math.abs(dy)/140));dragY.set(resisted);dragScale.set(1-Math.min(.009,Math.abs(resisted)*.00036))}} onTouchEnd={e=>{if(!touchStart.current)return;const dx=e.changedTouches[0].clientX-touchStart.current.x;const dy=e.changedTouches[0].clientY-touchStart.current.y;touchStart.current=null;dragY.set(0);dragScale.set(1);if(Math.abs(dy)>55&&Math.abs(dy)>Math.abs(dx)*1.2){if(dy<0){if((scene.type==='quiz'||scene.type==='calls')&&!revealed){setRevealed(true);return}go(index===scenes.length-1?0:Math.min(scenes.length-1,index+1))}else go(Math.max(0,index-1))}}} onTouchCancel={()=>{touchStart.current=null;dragY.set(0);dragScale.set(1)}}>
  <div className="glow"/><div className="grain"/>{scene.type==='month'&&<div className="month-date">{scene.kicker}</div>}<div ref={contentRef} className="scene-content">
   {scene.type!=='month'&&<div className="eyebrow"><span className="eyebrow-line"/>{scene.kicker}<span className="eyebrow-line"/></div>}
   <h1>{scene.title}</h1>
   <p className="note">{text}</p>
   {scene.type==='calls'&&!revealed&&<input aria-label="Предположение о часах звонков" type="range" min="1" max="1000" value={guess} onChange={e=>setGuess(+e.target.value)}/>}
   {scene.type==='calls'&&!revealed&&<span className="range-value">{guess} часов</span>}
  </div><div className="poster-art" aria-hidden="true"><div className="sun"/><div className="tree tree--one"/><div className="tree tree--two"/><div className="tree tree--three"/><div className="hill hill--back"/><div className="hill hill--front"/><div className="spark spark--one"/><div className="spark spark--two"/><div className="spark spark--three"/></div>
  <footer className="scene-footer"><span>СВАЙП ВВЕРХ / ВНИЗ</span><span>{String(index+1).padStart(2,'0')} / {scenes.length}</span></footer>
 </motion.main>
}
function App(){const [index,setIndex]=useState(0);const go=next=>setIndex(next);return <AnimatePresence mode="sync"><Scene key={index} index={index} scene={scenes[index]} go={go}/></AnimatePresence>}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
