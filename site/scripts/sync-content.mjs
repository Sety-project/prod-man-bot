// Copies all content directories into src/content/docs/ before build.
// Use this for Vercel (or any platform where symlinks aren't reliable).
// Configured in vercel.json as the buildCommand.
//
// Usage: node scripts/sync-content.mjs

import { cpSync, rmSync, lstatSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '../..');
const docsDir = resolve(__dirname, '../src/content/docs');

const dirs = ['projects', 'company', 'personas', 'workflows', 'templates'];

for (const name of dirs) {
  const src = resolve(repoRoot, name);
  const dest = resolve(docsDir, name);

  // Remove existing symlink or directory
  try {
    const stat = lstatSync(dest);
    rmSync(dest, { recursive: true, force: true });
    console.log(`Removed ${stat.isSymbolicLink() ? 'symlink' : 'dir'}: ${name}`);
  } catch {
    // doesn't exist, that's fine
  }

  cpSync(src, dest, { recursive: true });
  console.log(`Synced ${name}/ -> src/content/docs/${name}`);
}
