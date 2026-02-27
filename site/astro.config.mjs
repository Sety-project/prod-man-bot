import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';
import mermaid from 'astro-mermaid';
import { fileURLToPath } from 'url';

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
          autogenerate: { directory: 'projects', collapsed: true },
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
