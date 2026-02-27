import { defineCollection } from 'astro:content';
import { docsSchema } from '@astrojs/starlight/schema';

// The `projects` collection is served via a symlink:
//   site/src/content/docs/projects -> ../../../../projects
// Run once: ln -s ../../../../projects src/content/docs/projects
//
// Each project folder becomes a section in Starlight's sidebar.
// Frontmatter in project markdown files can include `title` and `description`
// to override Starlight's auto-generated titles.

export const collections = {
  docs: defineCollection({ schema: docsSchema() }),
};
