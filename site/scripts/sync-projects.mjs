// Alternative to symlink: copy ../projects into src/content/docs/projects before build.
// Use this if your deploy platform doesn't support symlinks (e.g. some Vercel configs).
//
// Usage: node scripts/sync-projects.mjs
// Add to build: "build": "node scripts/sync-projects.mjs && astro build"

import { cpSync, rmSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = resolve(__dirname, '../../projects');
const dest = resolve(__dirname, '../src/content/docs/projects');

rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true });

console.log(`Synced projects/ -> ${dest}`);
