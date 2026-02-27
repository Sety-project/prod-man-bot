import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';
import mermaid from 'astro-mermaid';
import { fileURLToPath } from 'url';
import { readFileSync, readdirSync, existsSync, statSync } from 'fs';
import { join, dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

function buildProjectSidebarItems() {
  const projectsDir = join(__dirname, '../projects');
  let entries;
  try {
    entries = readdirSync(projectsDir).filter(name => {
      try { return statSync(join(projectsDir, name)).isDirectory(); }
      catch { return false; }
    });
  } catch { return []; }

  return entries.map(slug => {
    let label = slug;
    const statusPath = join(projectsDir, slug, 'status.json');
    if (existsSync(statusPath)) {
      try {
        const data = JSON.parse(readFileSync(statusPath, 'utf-8'));
        if (data.project_name) label = data.project_name;
      } catch {}
    }
    return { label, collapsed: true, autogenerate: { directory: `projects/${slug}`, collapsed: true } };
  });
}

// Content directories are served via symlinks in src/content/docs/:
//   projects  -> ../../../../projects
//   company   -> ../../../../company
//   personas  -> ../../../../personas
//   workflows -> ../../../../workflows
//   templates -> ../../../../templates
// Symlinks are auto-created by `npm install` (scripts/postinstall.mjs)

export default defineConfig({
  output: 'static',
  adapter: vercel(),
  vite: {
    resolve: {
      // Allow imports from symlinked content files (e.g. projects/index.mdx)
      // to reference site components using the @components alias.
      alias: [
        {
          find: '@components',
          replacement: fileURLToPath(new URL('./src/components', import.meta.url)),
        },
      ],
    },
  },
  integrations: [
    mermaid({ theme: 'default', autoTheme: true }),
    starlight({
      title: 'Product Pipeline',
      sidebar: [
        {
          label: 'Docs',
          collapsed: true,
          items: [
            { label: 'Company', collapsed: true, autogenerate: { directory: 'company', collapsed: true } },
            { label: 'Personas', collapsed: true, autogenerate: { directory: 'personas', collapsed: true } },
            { label: 'Workflows', collapsed: true, autogenerate: { directory: 'workflows', collapsed: true } },
            { label: 'Templates', collapsed: true, autogenerate: { directory: 'templates', collapsed: true } },
          ],
        },
        {
          label: 'Projects',
          collapsed: true,
          items: [
            { label: 'Dashboard', link: '/projects/' },
            { label: 'About', link: '/projects/readme/' },
            ...buildProjectSidebarItems(),
          ],
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
