# site/ — Product Pipeline Documentation Site

Astro + Starlight site that renders PM bot project artifacts as browsable HTML. Access is controlled via Vercel Deployment Protection (password), configured in the Vercel dashboard — no app-level auth code.

---

## Stack

| Layer | Package |
|---|---|
| Framework | `astro` (`output: 'static'` — fully prerendered) |
| Docs theme | `@astrojs/starlight` |
| Auth | Vercel Deployment Protection (dashboard config, not in code) |
| Adapter | `@astrojs/vercel` |

---

## Directory Structure

```
site/
├── CLAUDE.md                          # This file
├── README.md
├── package.json
├── astro.config.mjs                   # Astro + Starlight + Vercel adapter
├── .env.example
├── scripts/
│   ├── postinstall.mjs                # Auto-creates projects/ symlink after npm install
│   └── sync-projects.mjs              # Alternative to symlink: copies ../projects before build
└── src/
    └── content/
        ├── config.ts                  # Astro content collection definition
        └── docs/
            └── projects/              # SYMLINK -> ../../../../projects (see setup below)
```

---

## How Content Works

Project markdown files in `../projects/` are served as Starlight docs via a symlink (preferred) or a copy script (fallback).

### Preferred: symlink (auto-created by postinstall)
```bash
npm install   # postinstall.mjs creates src/content/docs/projects -> ../../../../projects
```

### Fallback: copy script (if symlinks aren't available on the platform)
Change `"build"` in `package.json` to:
```
"node scripts/sync-projects.mjs && astro build"
```

### Frontmatter
All templates and existing project files include `title:` frontmatter so Starlight renders clean sidebar labels.

---

## Access Control

**Currently: Vercel Deployment Protection (password)**

Set up in the Vercel dashboard: Project → Settings → Deployment Protection → Password Protection.
Requires Vercel Pro plan. No code changes needed.

**Future: Google OAuth (if needed)**
When domain-restricted SSO is required, reintroduce `auth-astro` + `@auth/core` with Google provider. Key design notes from prior implementation:
- Switch `output` to `'static'` with `export const prerender = false` on auth routes only
- Domain restriction via `ALLOWED_EMAIL_DOMAINS` (comma-separated) + `ALLOWED_EMAILS` (individual guests)
- Header sign-out/email display via client-side fetch to `/api/auth/session`

---

## Todo

### Needs human action
- [ ] **Vercel password protection** — enable in Vercel dashboard: Project → Settings → Deployment Protection

### Done
- [x] Symlink + `postinstall` script
- [x] Frontmatter on all templates + `defi-risk-ratings` project files
- [x] Google OAuth removed (replaced by Vercel password protection)

### Known gaps
- `@astrojs/vercel@9.x` has a `path-to-regexp` transitive vulnerability (via `@vercel/routing-utils`); no upstream fix available without downgrading to v8.0.4. Low risk for an internal tool.
- Starlight's `autogenerate` sidebar uses directory structure of `projects/`; nested folders become sub-sections automatically

---

## Running Locally

```bash
cd site
npm install    # also creates the projects/ symlink via postinstall
npm run dev
```

Site runs at `http://localhost:4321`.
