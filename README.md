# MiniatureAI

AI-painted story exhibitions inspired by Islamic, Ottoman, and Persian miniature art.

MiniatureAI turns a short emotional seed into a structured digital manuscript: a poetic story, 3 to 5 visual scenes, symbolic direction, color palettes, and copy-ready image prompts. It is built for creative AI demos where the process matters as much as the final artwork.

![MiniatureAI landing page](docs/screenshots/landing.png)

## What It Does

MiniatureAI guides a user through a simple creative flow:

1. Choose a theme: Love, Death, or Homeland.
2. Add a story seed, optional place, optional character, and mood.
3. Generate a preference-based image prompt from those choices.
4. Create a poetic story and scene-by-scene miniature art direction.
5. Export the story, prompts, and structured JSON.

![Create page with preference prompt](docs/screenshots/create-preference-prompt.png)

## Highlights

- Live preference prompt preview while the user edits their choices
- Structured AI output validated with Zod
- Mock generation mode that works without API keys
- Optional OpenAI-backed generation path
- Scene-level prompts with cultural and visual safety constraints
- Local project library powered by Zustand
- Gallery pages for generated and demo exhibitions
- Export tools for story text, prompts, Markdown, and JSON
- Responsive museum-like interface with dark manuscript-inspired styling

## Gallery Output

Each generated exhibition includes a main preference-based prompt plus individual scene prompts. The prompt is designed to be copied into an image generation model while preserving the user's theme, mood, setting, character, and story seed.

![Gallery page with preference prompt](docs/screenshots/gallery-prompt.png)

MiniatureAI is responsive across desktop and mobile layouts.

![Mobile gallery page](docs/screenshots/mobile-gallery.png)

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Zustand
- Zod
- Lucide React
- OpenAI SDK, optional

## AI Workflow

The app uses a structured pipeline instead of a single free-form prompt:

1. Validate user input.
2. Interpret the selected theme and emotional seed.
3. Build a preference-based image prompt.
4. Generate a short poetic story.
5. Split the story into 3 to 5 miniature-style scenes.
6. Add characters, setting, symbols, emotional tone, composition, and palette.
7. Generate copy-ready image prompts for each scene.
8. Assemble a gallery-ready exhibition object.
9. Validate the final response before rendering it.

If no OpenAI credentials are configured, the app falls back to a deterministic local mock generator so the experience remains usable in demos and deployments.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Optional OpenAI Setup

Create `.env.local` to enable the OpenAI generation path:

```bash
OPENAI_API_KEY=
AI_PROVIDER=openai
OPENAI_MODEL=gpt-4.1-mini
```

Only `OPENAI_API_KEY` and `AI_PROVIDER=openai` are required. Without them, mock mode is used automatically.

## Scripts

```bash
npm run dev      # Start the local dev server
npm run build    # Build for production
npm run start    # Run the production build
npm run lint     # Run ESLint
```

Useful validation commands:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Project Structure

```text
app/
  api/generate/route.ts
  create/page.tsx
  gallery/[id]/page.tsx
  examples/page.tsx
components/
  miniature/
  layout/
  ui/
data/
  examples.ts
docs/
  screenshots/
lib/
  ai/
  storage/
  utils/
types/
  miniature.ts
```

## Cultural Direction

MiniatureAI aims for respectful visual storytelling. Its prompts avoid sacred text as decoration, religious disrespect, political propaganda, hate speech, graphic violence, and generic fantasy art language. The visual language focuses on symbolism, memory, ornament, architecture, light, geometry, and poetic restraint.

## Roadmap

- Connect generated prompts to an image generation model
- Add per-scene editing and regeneration
- Add multilingual output, including Turkish
- Add shareable gallery links backed by a database
- Add PDF or HTML exhibition exports
- Add curated art-history references and citations
