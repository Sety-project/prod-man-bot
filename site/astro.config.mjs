import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';
import mermaid from 'astro-mermaid';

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
  integrations: [
    mermaid({ theme: 'default', autoTheme: true }),
    starlight({
      title: 'Product Pipeline',
      sidebar: [
        {
          label: 'Docs',
          items: [
            { label: 'Company', autogenerate: { directory: 'company' } },
            { label: 'Personas', autogenerate: { directory: 'personas' } },
            { label: 'Workflows', autogenerate: { directory: 'workflows' } },
            { label: 'Templates', autogenerate: { directory: 'templates' } },
          ],
        },
        {
          label: 'Projects',
          autogenerate: { directory: 'projects' },
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
