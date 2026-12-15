import template from '../lib/sw-template.js?raw';

// O service worker é gerado no build: cada publicação ganha uma versão nova,
// o que faz os leitores receberem a atualização automaticamente.
export function GET() {
  const version = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  return new Response(template.replace(/__VERSION__/g, version), {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Service-Worker-Allowed': '/' },
  });
}
