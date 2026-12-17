// Тексты лендинга — дословно из макета «Stage · Сайт v2 · 1440» (Figma Diploma 899:5155)
import hero from '@/assets/images/hero.jpg'
import help from '@/assets/images/help.jpg'
import article1 from '@/assets/images/article-1.jpg'
import article2 from '@/assets/images/article-2.jpg'
import article3 from '@/assets/images/article-3.jpg'
import article4 from '@/assets/images/article-4.jpg'
import iconTired from '@/assets/icons/tired.png'
import iconSleep from '@/assets/icons/sleep.svg'
import iconHeat from '@/assets/icons/heat.png'
import iconFog from '@/assets/icons/fog.png'
import iconMood from '@/assets/icons/mood.png'
import iconAnxiety from '@/assets/icons/anxiety.png'
import iconJoints from '@/assets/icons/joints.png'

export type Link = { label: string; href: string }

export const nav: Link[] = [
  { label: 'Симптомы', href: '#symptoms' },
  { label: 'Что помогает', href: '#help' },
  { label: 'Приложение', href: '#app' },
  { label: 'Статьи', href: '#articles' },
]

export const download: Link = { label: 'Скачать', href: '#start' }

export const hero_ = {
  title: 'Просто немного устала?',
  lead: 'Плохо спишь, бросает в жар, забываешь слова, злишься без причины? После 40 это часто связано с перименопаузой. Ты не придумываешь, и с этим можно разобраться.',
  primary: { label: 'Как ты сегодня?', href: '#start' },
  secondary: { label: 'Узнать, что со мной', href: '#symptoms' },
  image: { src: hero, alt: 'Женщина устало лежит в кресле, рядом журналы и портфель' },
}

export type Symptom = { label: string; icon: string; fit: 'cover' | 'zoom' | 'glyph' }

export const symptoms = {
  title: 'Узнаёшь себя?',
  lead: 'Эти изменения редко приходят по одному и часто кажутся не связанными друг с другом. На деле у них может быть одна причина.',
  /* капсулы с иконками набора «07 · Иконки» (Figma 948:36414);
     fit — как иконка вписана в квадрат 24: cover — целиком, zoom — с подрезкой
     (Жар), glyph — векторная луна 17 × 20 в рамке 13 × 15 (Плохо сплю) */
  items: [
    { label: 'Устала', icon: iconTired, fit: 'cover' },
    { label: 'Плохо сплю', icon: iconSleep, fit: 'glyph' },
    { label: 'Бросает в жар', icon: iconHeat, fit: 'zoom' },
    { label: 'Туман в голове', icon: iconFog, fit: 'cover' },
    { label: 'Не в духе', icon: iconMood, fit: 'cover' },
    { label: 'Тревожно', icon: iconAnxiety, fit: 'cover' },
    { label: 'Болят суставы', icon: iconJoints, fit: 'cover' },
  ] satisfies Symptom[],
}

export const helpBlock = {
  title: 'С этим можно что-то сделать',
  lead: 'Есть лечение, которое врачи рекомендуют при сильных приливах, и есть варианты для тех, кому оно не подходит. Чем раньше ты поговоришь с врачом, тем больше выбор.',
  button: { label: 'Что помогает', href: '#app' },
  image: { src: help, alt: 'Женщина в деловом костюме лежит, свесившись с кресла' },
}

export type StepLabel = { lead: string; main: string; mainRegular?: boolean }

export const steps = {
  title: 'Stage поможет разобраться',
  lead: 'Пара минут в день. Без дневников, оценок и чувства вины.',
  /* подписи карточек: первая строка серым градиентом, вторая — Semi Bold.
     mainRegular — вторая строка обычным начертанием градиентом (так было у
     «прогресс» в макете; по правке студентки выделен жирным, как остальные) */
  items: [
    { lead: 'Отметь,', main: 'как ты сегодня' },
    { lead: 'Получи', main: 'один шаг' },
    { lead: 'Сделай его', main: 'прямо в приложении' },
    { lead: 'Чувствуй', main: 'прогресс' },
  ] satisfies StepLabel[],
}

export type Article = { tag: string; title: string; image: { src: string; alt: string } }

export const articles = {
  title: 'Почитать',
  lead: 'Коротко и по делу о том, что с тобой происходит.',
  prev: 'Предыдущие статьи',
  next: 'Следующие статьи',
  items: [
    { tag: 'Приливы', title: 'Бросает в жар: что такое приливы и что помогает', image: { src: article1, alt: 'Женщина в красном платье на улице' } },
    { tag: 'Приливы', title: 'Бросает в жар: что такое приливы и что помогает', image: { src: article2, alt: 'Женщина в боксёрских перчатках на красном фоне' } },
    { tag: 'Память', title: 'Туман в голове после 40', image: { src: article3, alt: 'Лицо женщины крупным планом, блестящая красная помада' } },
    { tag: 'Сон', title: 'Почему я просыпаюсь в 3 ночи', image: { src: article4, alt: 'Женщина свернулась в кресле в полутёмной комнате' } },
  ] satisfies Article[],
}

export const final = {
  title: 'Отправим приглашение',
  lead: 'Отправь email и стань одной из первых пользовательниц',
  success: 'Спасибо! Напишем, когда Stage откроется.',
}

export const footer = {
  columns: [
    { title: 'Симптомы', links: ['Сон', 'Приливы', 'Настроение', 'Память', 'Суставы'] },
    { title: 'Что помогает', links: ['Лечение', 'Движение', 'Питание', 'К врачу'] },
    { title: 'Stage', links: ['Приложение', 'Памятка к приёму', 'Приватность'] },
  ],
  note: 'Stage не ставит диагнозов и не заменяет врача. Если тебе плохо прямо сейчас, звони 112.',
  copyright: '© 2026 Stage',
}
