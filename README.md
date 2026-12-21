# John Kim — Portfolio

My personal portfolio site: projects, skills, experience and a way to get in touch.

**Live site: [johnmkim.vercel.app](https://johnmkim.vercel.app)**

![Portfolio home page](docs/screenshot.jpg)

## Highlights

- **Interactive backgrounds**: switchable themes (Neural Network in 3D WebGL, plus Starfall, Matrix Rain and Ocean Depths on 2D canvas), with an on/off toggle and reduced-motion support.
- **Working terminal**: type commands such as `help`, `about`, `skills`, `projects` and `contact`, or play rock-paper-scissors with `game`.
- **Featured apps**: screenshots, tech stacks and a details view for each project, with links to the live app and its code.
- **Live GitHub contributions**: a graph that combines my personal and work GitHub accounts, refreshed daily. It shows real daily counts only, with hover and tap details and keyboard navigation. Data comes from my [contribution-merge](https://github.com/swz22/contribution-merge) project.
- **Experience timeline**: each role shown with a boarding-pass style detail card.
- **Contact form**: validated in the browser and sent by email.
- **Responsive and accessible**: designed for phones, tablets and desktops, with keyboard support and screen-reader labels.

## Tech stack

| Area             | Tools                                                |
| ---------------- | ---------------------------------------------------- |
| Framework        | Next.js 14 (App Router), React 18, TypeScript        |
| Styling          | Tailwind CSS, Radix UI                               |
| Animation and 3D | Framer Motion, GSAP, Three.js with React Three Fiber |
| Forms and email  | React Hook Form, Zod, Resend                         |
| Hosting          | Vercel (deploys automatically from `main`)           |

## Run it locally

Requirements: Node.js 22.11 or newer and pnpm 8 or newer.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

The contact form needs two environment variables in `.env.local`:

| Variable         | What it's for                                                                 |
| ---------------- | ----------------------------------------------------------------------------- |
| `RESEND_API_KEY` | API key for [Resend](https://resend.com), which sends the contact form emails |
| `CONTACT_EMAIL`  | Address that receives contact form messages                                   |

Everything else works without them. A production build (`pnpm build`) fails if `RESEND_API_KEY` isn't set, so set any placeholder value for local builds.

Other scripts:

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `pnpm build`      | Production build               |
| `pnpm type-check` | TypeScript check               |
| `pnpm format`     | Format all files with Prettier |

## Project structure

```
app/            Pages, layout and API routes (contact form, GitHub contributions)
components/     Sections (hero, projects, skills, experience, contact), layout and UI pieces
components/three/  Background themes
data/           Projects, skills and experience content
lib/, hooks/    Shared helpers and React hooks
public/         Images, icons and flags
```

## Credits

Flag images are from [flag-icons](https://github.com/lipis/flag-icons) (MIT License); see `public/flags/LICENSE`.
