# Zekri Fitra Ramadhan — Portfolio

Personal portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS 4, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Content

- Profile and experience details are based on the latest uploaded English CV.
- The 11 project cards and their visual previews are based on the latest uploaded portfolio PDF (pages 12–22).
- The graduation portrait is extracted from the profile page in the portfolio PDF.

## Customize

- Main website content: `app/page.tsx`
- Global styling: `app/globals.css`
- Profile photo: `public/profile-portrait.jpeg`
- Project preview images: `public/projects/`

The project preview images are page renders from the supplied portfolio document. Replace them with standalone screenshots if you have higher-resolution project captures.
