# Stage — лендинг

Код макета «Stage · Сайт v2 · 1440» (Figma Diploma, узел `899:5155`).
React + Vite + TypeScript, стили — CSS Modules и токены в `src/styles/tokens.css`.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

## Устройство

```
src/
├── components/
│   ├── atoms/       Button, Logo
│   ├── molecules/   Orb (шар финала), StepCard (карточка шага на шейдере), ArticleCard
│   └── organisms/   Header, Hero, Symptoms, Help, Steps, Articles, Final, Footer
├── data/content.ts  все тексты и картинки страницы — дословно из макета
├── lib/
│   ├── custom-effects/   модуль шейдера из Figma (Chromatic metal) — дословно, не править
│   ├── shaders.ts        параметры шейдеров из макета
│   └── keyframedShader.ts  анимация параметра evolution по ключевым кадрам Figma
└── styles/          tokens, base, typography
```

## Шейдеры

Карточки шагов и шар финала — шейдеры Figma на пакете `@figma/expressive-components`
(WebGPU + HTML-in-Canvas, Chrome 157+). В браузерах без этих API (Safari, Firefox)
показывается запасной вид — те же градиенты из макета без живого эффекта.

## Шрифт

В макете SF Pro и SF Pro Condensed. На устройствах Apple используется системный SF Pro,
на остальных — Roboto Flex (Google Fonts) с той же осью ширины.
