import config from '../../site.config.mjs';
import { path } from '../lib/posts';

export function GET() {
  const p: any = config.pwa || {};
  const manifest = {
    id: path(''),
    name: p.name || config.title,
    short_name: p.shortName || config.brand.name,
    description: p.description || config.description,
    lang: config.language,
    start_url: path(''),
    scope: path(''),
    display: p.display || 'standalone',
    background_color: p.backgroundColor || config.theme.light.background,
    theme_color: p.themeColor || config.seo.themeColor || config.theme.light.background,
    icons: [
      { src: path('icons/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: path('icons/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: path('icons/maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Minha biblioteca', url: path('favoritos/') },
      { name: 'Buscar textos', url: path('busca/') },
      { name: 'Todos os textos', url: path('textos/') },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
}
