// Creates symlinks from src/content/docs/* -> repo-root directories.
// Runs automatically after `npm install` via the postinstall hook.

import { symlinkSync, lstatSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const docsDir = resolve(__dirname, '../src/content/docs');

const links = ['projects', 'company', 'personas', 'workflows', 'templates'];

for (const name of links) {
  const linkPath = resolve(docsDir, name);
  const target = `../../../../${name}`;
  let exists = false;
  try { lstatSync(linkPath); exists = true; } catch {}
  if (exists) {
    console.log(`Symlink exists:  src/content/docs/${name}`);
  } else {
    symlinkSync(target, linkPath);
    console.log(`Created symlink: src/content/docs/${name} -> ${target}`);
  }
}
