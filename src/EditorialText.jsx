import React from 'react';
import { m, useReducedMotion } from 'framer-motion';
import TextReveal from './TextReveal';

// Phrases are taken directly from the author's text.
const accents = {
  cover: [
    ['нашим с тобой итогам года', 'warm'],
    ['ебейшими навыками', 'display']
  ],
  intro: [
    ['самым ахуенным', 'display'],
    ['бок о бок с тобой', 'soft'],
    ['мы ваще встречаемся', 'soft'],
    ['самая счастливая пара на свете', 'warm'],
    ['вместе с тобой', 'soft']
  ],
  start: [
    ['С ТОБОЙ!!!!!!', 'display'],
    ['отмечание нг', 'warm']
  ],
  january: [
    ['мы тада начали встречаца', 'soft'],
    ['жоска смачно резко неожиданно засасались', 'warm'],
    ['начали встерчаца', 'soft'],
    ['до сих пор', 'display']
  ],
  february: [
    ['ХОРОШИЙ телефон', 'display'],
    ['мега пиздатый подаарок', 'warm'],
    ['самый ахуенный из всех твоих подарков', 'soft'],
    ['ты скучала по мне', 'soft'],
    ['так тепло на душе стало что кому то нужен', 'soft'],
    ['ХАХАХАХАХАХХАХАХХХА', 'display'],
    ['стардью', 'warm']
  ],
  march: [['самый дорогой подарок', 'warm'], ['гуся', 'soft'], ['А ЕЩЕ Я ПОСТРИГСЯ В МАРТЕ', 'display'], ['ко мне присосался клещ', 'warm']],
  april: [['мы с данилом приходили к те ночью', 'soft'], ['твоя дршка', 'warm'], ['на новый уровень', 'display']],
  may: [['у тебя на даче', 'soft'], ['кошечек и котов уличных', 'warm'], ['ты постриглась', 'display']],
  june: [['мы собирались у никитки', 'warm'], ['НУ И ЛТО КОНЕЧНО', 'display'], ['я сидел дома скучал по те оч сильно', 'soft'], ['это твой прайм', 'warm'], ['в очках с темными волосами', 'soft']],
  july: [['НУ А В ИЮЛЕ МЫ УЖЕ ПОЕХАЛИ В ЛТО ВМЕСТЕ УРААААААА', 'display'], ['смена была ахуенная', 'warm'], ['отношения апять вышли на новый уровень', 'soft']],
  august: [['с корич рубашкой', 'warm'], ['ласт месяц лета', 'soft'], ['август грустный был', 'display']],
  september: [['страха залёта', 'warm'], ['полноценные фанаты', 'display'], ['купил се премку на пол года в тг', 'soft'], ['подарочков закинул чутчут', 'warm']],
  october: [['стали офф. психбольными', 'display'], ['подсели на антидепры', 'warm'], ['укради яйцо', 'soft']],
  november: [['этот месяц был самым напряжным', 'display'], ['оч сильно переживал', 'soft'], ['новые скинчики в роблоксе', 'warm']],
  december: [['месяц просто сам по себе прошел ахуенно', 'warm'], ['просто лайтовый, но оч приятный месяц', 'soft'], ['который я провел с тобой', 'display']],
  quiz: [['самый активный день', 'warm']],
  peak: [['ЕБУЧИХ СООБЩЕНИЙ', 'display'], ['самым активным месяцем', 'warm']],
  longcall: [['самый длинный звонок', 'warm']],
  letter: [
    ['собачка', 'warm'],
    ['я уже не представляю свою жизнь без тебя', 'soft'],
    ['я обожаю проводить с тобой время', 'warm'],
    ['даже "ссориться" с тобой', 'soft'],
    ['новый годик', 'warm'],
    ['ЦЕЛЫЙ НАХУЙ ГОД!!!!!!', 'display'],
    ['будем жить отдельно от родителей, вместе!!!!', 'soft'],
    ['котэка заведем', 'warm'],
    ['я тебя оч сильно люблю', 'soft'],
    ['жить тобой, дышать тобой, быть с тобой!!!', 'display'],
    ["люблюююююююю тебяяяяяяяяяяя!!!!!!", 'display']
  ],
  stories: [
    ['большие письма', 'warm'],
    ['открыть их через год', 'soft'],
    ['"напишешь письмо"', 'display'],
    ['"давай когда будем жить вместе заведем бычий цепень"', 'warm'],
    ['"если ты сука только посмеешь мне сделать предложение быстрее меня, уебище"', 'warm']
  ]
};

const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const monthAccentKeys = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

export function decorate(text, type, month) {
  const key = type === 'month' ? monthAccentKeys[month] : type;
  const phrases = accents[key] || [];
  const styles = new Map(phrases);
  const alternatives = phrases.map(([phrase]) => phrase).sort((a, b) => b.length - a.length).map(escapePattern);
  alternatives.push('\\d+(?:[ \\u00a0]\\d{3})*');
  const pattern = new RegExp('(' + alternatives.join('|') + ')', 'g');
  return text.split(pattern).map((part, index) => {
    const style = styles.get(part) || (/^\d/.test(part) ? 'number' : null);
    return style ? <span key={index} className={'editorial-accent editorial-accent--' + style}>{part}</span> : part;
  });
}

function paragraphs(text, type, month) {
  if (type === 'month' && month === 0) {
    return text.split(/ (?=Но то что мы|По фоткам этот месяц)/);
  }
  if (type === 'intro') {
    return text.split(/ (?=так еще и|Правильна говорят)/);
  }
  if (type === 'stories' || type === 'month' || type === 'letter') return text.split('\n\n');
  return text.split('\n');
}

export default function EditorialText({ text, type, month, revealed = false, className = '' }) {
  const reduce = useReducedMotion();
  if (typeof text !== 'string' || !text) return null;
  return <m.div className={'note editorial-text ' + className}
    initial={revealed && !reduce ? { opacity: 0, y: 9 } : false}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: reduce ? 0 : .38, ease: [.16, 1, .3, 1] }}>
    {paragraphs(text, type, month).map((paragraph, index) => <p key={index}>
      <TextReveal mode="lines">{decorate(paragraph, type, month)}</TextReveal>
    </p>)}
  </m.div>;
}
