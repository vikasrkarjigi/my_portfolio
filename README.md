<div align="center">

# Vikas Ravikumar Karjigi · Portfolio

**The personal site of an AI Engineer who builds agents, RAG systems and LLM inference that hold up in production.**

[**vkarjigi-portfolio.vercel.app**](https://vkarjigi-portfolio.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

<p align="center">
  <img src="docs/screenshots/desktop-dark.jpg" alt="Portfolio home page in dark mode" width="49%" />
  <img src="docs/screenshots/desktop-light.jpg" alt="Portfolio home page in light mode" width="49%" />
</p>

## Overview

This is the source for my portfolio. It is built for the people who read it most, recruiters and hiring managers, so the goal is simple: show what I have shipped, with real numbers, in a way that is quick to scan on any device.

Everything on the page comes from a single typed content file, so the site, the on-page assistant and my resume always tell the same story.

## Design

**Midnight Sapphire** on the dark theme (sapphire navy, sunlit gold, aurora teal) and **Cloud Dancer** on the light theme (Pantone 2026 soft white, navy ink, amber bronze). Gold is kept to accents, navy carries trust, teal marks live signals. Gilded hairlines, 3D tilting cards and a WebGL centerpiece, with type set in Cormorant Garamond and Manrope.

## Features

| | |
| --- | --- |
| **Hiring lens** | Visitors pick the role they are hiring for (AI Engineer, Data Scientist, Forward Deployed, Solutions or Software Engineer) and the experience section highlights the evidence for that role. |
| **Career index** | A sticky timeline on desktop that fills as you scroll, with a headline metric for every role. Cards tilt in 3D under the cursor. |
| **3D portfolio case** | An interactive WebGL case holding project cards like files, with gold icon callouts and leader lines around it. Hover lifts a card out, click jumps to the project. Pauses off screen and falls back gracefully without WebGL. |
| **How I work pipeline** | Scope, Build, Evaluate, Guard, Ship as a model pipeline with a signal pulse moving through the stages. |
| **Run logs** | Step by step replays of three systems I built: a grounded Slack agent, a clinical guardrail and a blocked unsafe action. |
| **OpsLens diagram** | An animated architecture view of my hackathon winning multi agent system, with links to its live demo and code. |
| **Profile assistant** | A chat that answers questions about my background only. Most answers come from local rules with no API call; anything else can fall back to Claude. |
| **Light and dark themes** | Dark by default. The toggle remembers the choice and reveals the new theme as a circle from the button. |
| **Command palette** | Press <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd> to jump to a section, switch the lens, change theme or copy my email. |
| **Mobile first** | Tested on iPhone, Android and desktop widths. Safe area aware, 44px tap targets, no horizontal scroll. |
| **Accessible motion** | Every animation respects the reduced motion setting. |

<p align="center">
  <img src="docs/screenshots/mobile-dark.jpg" alt="Mobile view in dark mode" width="260" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-light-lens.jpg" alt="Mobile view in light mode with the hiring lens" width="260" />
</p>

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 with theme tokens in CSS variables |
| Motion and 3D | Framer Motion, React Three Fiber with Drei and three.js, View Transitions API for the theme switch |
| Type | Cormorant Garamond, Manrope and JetBrains Mono via `next/font` |
| Assistant | Rule engine in TypeScript, optional fallback through the Anthropic SDK |
| Hosting | Vercel (production from `master`, previews for every branch) |

## Project structure

```
.
├── docs/screenshots/          Images used in this README
├── public/images/             Avatar and portrait
└── src/
    ├── app/
    │   ├── api/chat/route.ts  Assistant fallback endpoint (rate limited, profile only)
    │   ├── globals.css        Theme tokens for light and dark, grain, spotlight, theme reveal
    │   ├── layout.tsx         Fonts, SEO metadata, JSON-LD, no flash theme script
    │   ├── page.tsx           Composes the page from sections
    │   ├── icon.svg           Favicon
    │   └── opengraph-image.tsx Social share image
    ├── components/
    │   ├── chat/              Assistant chat widget
    │   ├── layout/            Nav, footer, theme toggle, command palette
    │   ├── sections/          Hero, experience, projects, awards, about, toolbox, contact
    │   ├── ui/                Reveal, spotlight card, section heading, chip
    │   ├── visuals/           3D portfolio case, run logs, OpsLens diagram
    │   └── providers.tsx      Motion settings and hiring lens state
    ├── content/
    │   └── profile.ts         Single source of truth for every word and number on the site
    └── lib/
        ├── chat/engine.ts     Rule based answers built from profile.ts
        ├── chat/system-prompt.ts  Profile only instructions for the AI fallback
        ├── events.ts          Open the chat or palette from anywhere
        └── lens.tsx           Hiring lens context
```

## How the assistant works

```mermaid
flowchart LR
    Q[Visitor question] --> R{Rule engine<br/>in the browser}
    R -- matched --> A[Instant answer<br/>from profile.ts]
    R -- off topic --> G[Polite refusal]
    R -- unknown --> S{"/api/chat"}
    S -- no API key --> N[Ask Vikas by email]
    S -- key set --> C[Claude, profile only<br/>short answer]
```

The rule engine covers experience, projects, skills, awards, education, location and contact, and it refuses unrelated requests. Facts that are not on the site, such as visa status or salary, are never guessed; the assistant points to email instead. The server route trims history, caps input length and rate limits each visitor.

## Getting started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/vikasrkarjigi/my_portfolio.git
cd my_portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run the TypeScript compiler without emitting |

## Configuration

The site runs fully without any environment variables. Set these in Vercel (Project → Settings → Environment Variables) or in a local `.env.local` to enable the AI fallback:

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `ANTHROPIC_API_KEY` | No | none | Enables the assistant's AI fallback |
| `CHAT_MODEL` | No | `claude-opus-5-5` | Model used for the fallback |

## Updating content

Edit `src/content/profile.ts`. Roles, dates, bullets, metrics, projects, awards and skills all live there. Each experience bullet has a `roles` list, which is what the hiring lens filters on. The page and the assistant pick up changes automatically.

## Deployment

The site deploys on Vercel. Pushing to `master` ships to production at [vkarjigi-portfolio.vercel.app](https://vkarjigi-portfolio.vercel.app); every other branch gets its own preview URL.

## License

The code is open for reference. The written content, photos and personal details are mine, so please don't reuse them without asking.

## Contact

**Vikas Ravikumar Karjigi** · [vikasravikarjigi26@gmail.com](mailto:vikasravikarjigi26@gmail.com) · [LinkedIn](https://www.linkedin.com/in/vikasrkarjigi/) · [GitHub](https://github.com/vikasrkarjigi)
