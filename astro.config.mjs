import { defineConfig } from 'astro/config';

// The live address. Also set as the custom domain in the repo's Pages settings.
export default defineConfig({
  site: 'https://www.rohanpayyavula.com',
  devToolbar: { enabled: false },
  // Code blocks in posts are styled by our own CSS; Shiki's inline themes don't fit the CSP.
  markdown: { syntaxHighlight: false },
  security: {
    // Astro writes a Content-Security-Policy <meta> on every page with hashes for
    // the exact scripts it ships, so injected scripts can't run.
    csp: {
      directives: [
        "default-src 'self'",
        "connect-src 'self' https://api.github.com",
        "img-src 'self' data: https:",
        "media-src 'self' https:",
        "font-src 'self' data:",
        "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
      // Language bars and dots use inline style attributes for their colors.
      styleDirective: {
        resources: [
          { resource: "'self'", kind: 'element' },
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
    },
  },
});
