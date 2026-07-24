# Portfolio

A modern personal portfolio built with [Next.js](https://nextjs.org), [TypeScript](https://www.typescriptlang.org), and [Tailwind CSS](https://tailwindcss.com).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

## Customize Your Content

All portfolio content lives in a single file:

```
src/data/portfolio.ts
```

Update your name, bio, skills, projects, experience, and social links there.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout & metadata
│   ├── page.tsx        # Main page composing all sections
│   └── globals.css     # Global styles & theme variables
├── components/
│   ├── Header.tsx      # Sticky nav with mobile menu
│   ├── Hero.tsx        # Landing section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills grid
│   ├── Projects.tsx    # Project cards
│   ├── Experience.tsx  # Work history timeline
│   ├── Contact.tsx     # Contact section
│   └── Footer.tsx      # Footer
├── data/
│   └── portfolio.ts    # ← Edit your content here
└── types/
    └── portfolio.ts    # TypeScript types
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## Deploy

The easiest way to deploy is [Vercel](https://vercel.com):

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new).
# portfolio
