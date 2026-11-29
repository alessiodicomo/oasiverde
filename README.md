# Oasi Verde Project

Landing page per **Oasi Verde Project**, realtà specializzata nell'allestimento di aree estive: spazi relax per famiglie, centri estivi e grandi eventi outdoor.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

## Sezioni

- **Hero**: messaggio principale e invito all'azione
- **Servizi**: aree relax per famiglie, eventi outdoor, gestione di spazi estivi
- **Chi siamo**
- **Footer** con i contatti della direzione

## Stack

- [Next.js 16](https://nextjs.org) con App Router
- React 19 e TypeScript
- Tailwind CSS 4
- Icone [Lucide](https://lucide.dev)

## Struttura

```
src/
├── app/
│   ├── layout.tsx      # metadati SEO e layout
│   ├── page.tsx        # composizione della pagina
│   └── globals.css
└── components/
    ├── Header.tsx
    ├── Hero.tsx
    ├── Services.tsx
    ├── About.tsx
    └── Footer.tsx
```

## Avvio in locale

```bash
npm install
npm run dev
```

Il sito è su http://localhost:3000. Per la build di produzione: `npm run build && npm start`.

Pensato per il deploy su [Vercel](https://vercel.com).
