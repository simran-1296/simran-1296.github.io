// @ts-check
import { readFileSync } from 'node:fs';
import { env } from 'node:process';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { sections } from './src/lib/markdown-sections';

/**
 * Puts the theme script in <head> of every page, ahead of first paint. Injected here rather than
 * written inline in the layout so the CSP below carries its hash along with every other script.
 * @type {import('astro').AstroIntegration}
 */
const themeInit = {
  name: 'theme-init',
  hooks: {
    'astro:config:setup': ({ injectScript }) => {
      injectScript('head-inline', readFileSync(new URL('./src/scripts/theme-init.js', import.meta.url), 'utf8'));
    }
  }
};

export default defineConfig({
  // The GitHub Pages user site. CI can override it with SITE_URL.
  site: env.SITE_URL || 'https://simran-1296.github.io',

  // Clean URLs without trailing slashes.
  trailingSlash: 'never',

  integrations: [themeInit, sitemap()],

  markdown: {
    // Every h2 in content/ becomes a section on the grid, like the rest of the site.
    processor: satteri({ hastPlugins: [sections()] }),
    // No code on this site, and Shiki's inline styles would need a looser CSP.
    syntaxHighlight: false
  },

  security: {
    // A <meta> policy on every page: scripts only from this origin or with a build-time hash.
    // Only applied by build and preview, not by the dev server.
    csp: {
      directives: ["default-src 'self'", "base-uri 'self'", "object-src 'none'", "form-action 'none'"],
      styleDirective: {
        // The design system positions a few elements with style attributes.
        resources: [
          { resource: "'self'", kind: 'element' },
          { resource: "'unsafe-inline'", kind: 'attribute' }
        ]
      }
    }
  }
});
