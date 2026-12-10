import { defineConfig } from 'vite';

// En Vercel, VERCEL_PROJECT_PRODUCTION_URL trae el dominio del proyecto (p. ej. carta.vercel.app),
// así la vista previa de WhatsApp usa una URL absoluta para la imagen.
const siteUrl = () => {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return '';
};

export default defineConfig({
  plugins: [
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl()),
    },
  ],
  build: {
    target: 'es2020',
    cssMinify: true,
  },
});
