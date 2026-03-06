// Creates symlinks from src/content/docs/* -> repo-root directories.
// Runs automatically after `npm install` via the postinstall hook.
//
// On Windows, uses 'junction' type (no admin rights required) with absolute paths.
// On Unix, uses relative symlinks.

import { symlinkSync, lstatSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const docsDir = resolve(__dirname, '../src/content/docs');
const repoRoot = resolve(__dirname, '../..');
const isWindows = process.platform === 'win32';

const links = ['projects', 'company', 'personas', 'workflows', 'templates'];

for (const name of links) {
  const linkPath = resolve(docsDir, name);
  // Windows junctions require absolute targets; Unix works fine with relative.
  const target = isWindows ? resolve(repoRoot, name) : `../../../../${name}`;
  const symlinkType = isWindows ? 'junction' : undefined;
  let exists = false;
  try { lstatSync(linkPath); exists = true; } catch {}
  if (exists) {
    console.log(`Symlink exists:  src/content/docs/${name}`);
  } else {
    symlinkSync(target, linkPath, symlinkType);
    console.log(`Created symlink: src/content/docs/${name} -> ${target}`);
  }
}
