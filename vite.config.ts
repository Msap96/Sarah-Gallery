import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({ mode }) => {
  const siteUrl = process.env.SITE_URL || loadEnv(mode, process.cwd(), '').SITE_URL;
  return {
    plugins: [react(), tailwindcss()],
    define: {
      // Builds without the production origin are shareable previews.
      __INQUIRY_FORM_ENABLED__: JSON.stringify(Boolean(siteUrl)),
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**', '**/admin/**', '**/supabase/**'],
      },
      // Optional switch for environments where file watching is unavailable.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
