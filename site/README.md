# Product Pipeline — Documentation Site

Astro + Starlight site that publishes PM bot project artifacts as browsable HTML. Access controlled via Vercel Deployment Protection.

## Stack

- **[Astro](https://astro.build)** — static site generator
- **[Starlight](https://starlight.astro.build)** — docs theme
- **[@astrojs/vercel](https://docs.astro.build/en/guides/integrations-guide/vercel/)** — Vercel adapter

## Quick Start

```bash
npm install    # installs deps + creates projects/ symlink
npm run dev    # http://localhost:4321
```

## Access Control

Password protection is configured in the Vercel dashboard — no app-level auth code. See [CLAUDE.md](CLAUDE.md) for details and notes on future Google OAuth migration.

## Developer Notes

See [CLAUDE.md](CLAUDE.md) for architecture, content pipeline setup, and todos.
