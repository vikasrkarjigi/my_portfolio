# vkarjigi-portfolio

My personal site: [vkarjigi-portfolio.vercel.app](https://vkarjigi-portfolio.vercel.app)

Next.js 16, React 19, Tailwind CSS 4 and Framer Motion, deployed on Vercel.

## Editing content

Everything on the page comes from one file: `src/content/profile.ts`. Change a title, a bullet or a number there and the page, the chat assistant and the AI fallback all pick it up.

Each experience bullet has a `roles` list. That's what the "What are you hiring for?" filter uses.

## The chat assistant

- `src/lib/chat-engine.ts` answers most questions in the browser with rules, so there is no API call for them.
- Questions it can't place go to `src/app/api/chat/route.ts`, which calls Claude with only the profile as context.
- Without `ANTHROPIC_API_KEY` set, the site runs fully rule based and tells visitors to email me for anything it can't answer.

Environment variables (Vercel → Project → Settings → Environment Variables):

| Name | Required | Default |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | only for the AI fallback | none |
| `CHAT_MODEL` | no | `claude-opus-5-5` |

## Running locally

```bash
npm install
npm run dev
```
