# Nick.mp4 Portfolio

A Windows 98-inspired single-page portfolio built with React and TypeScript.

**Live site:** [nickmp4.dev](https://nickmp4.dev/)

![Landing page screenshot](public/temp-landing.png)

## Features

- **Retro boot screen** with a BIOS-style startup and a Windows 98 loading splash. Press any key or click to skip, and it only plays once per visit.
- **98.css window sections** for Experience, Projects, Skills and About. Each window can be minimized with a Win98-style outline animation.
- **Fixed taskbar** with links to each section and a live clock
- **Guestbook:** visitors leave a name and an emoticon, saved in a Supabase database with row-level security
- **Fun facts** on the headshot that shows a new random fact on each click
- **Custom 98-style cursors**
- **Accessible and responsive:** semantic HTML, keyboard navigation, reduced-motion support and mobile layouts

## Tech Stack

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vite.dev)
- [98.css](https://jdan.github.io/98.css/) with custom wrapper components
- [Supabase](https://supabase.com) for the guestbook database
- [GSAP](https://gsap.com) for stepped, retro-style animations
- [Vercel](https://vercel.com) for hosting

## Project Structure

```
src/
  components/   # Reusable UI (Window, Desktop, Taskbar, CardGrid, ProjectCard, ...)
  sections/     # Page sections (Landing, Experience, Projects, Skills, About, Contact)
  lib/          # Supabase client, guestbook queries, animation helpers
  styles/       # Theme variables and global styles
  assets/       # Assets used throughout the website
```

All site content is stored in `(section).ts`, so updating your experience or projects only means editing those files

## Getting Started

```bash
git clone https://github.com/[yourname]/portfolio-26.git
cd portfolio-26
npm install
npm run dev
```

### Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the local dev server           |
| `npm run build`   | Type-check and build for production  |
| `npm run preview` | Preview the production build locally |

## Deployment

Every push to `main` deploys automatically on Vercel

## Credits

- UI styling: [98.css](https://github.com/jdan/98.css) by Jordan Scales
- Background images: [me!]

## Contact

[Nick [Sheninger]](https://www.linkedin.com/in/nicholas-sheninger-9a8ba133b/) · [nick.sheninger@gmail.com]
