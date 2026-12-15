// Biblioteca pessoal do leitor: salvos, progresso e textos offline.
// Tudo fica no localStorage do navegador. Nada é enviado a servidor algum.
const KEY = 'linha-nova-leitura-v1';
export const SAVED_CACHE = 'ln-salvos-v1';

export type Entry = {
  id: string; title: string; url: string;
  category?: string; minutes?: number;
  saved?: boolean; offline?: boolean; read?: boolean;
  progress?: number; updated?: number;
};
export type Store = Record<string, Entry>;

// Só aceita caminhos do próprio site (evita links perigosos vindos de um arquivo importado).
export const safeUrl = (url: unknown): url is string => typeof url === 'string' && url.startsWith('/') && !url.startsWith('//');

export function readStore(): Store {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}
function writeStore(store: Store) { try { localStorage.setItem(KEY, JSON.stringify(store)); return true; } catch { return false; } }
const notify = (id: string) => window.dispatchEvent(new CustomEvent('leitura:change', { detail: id }));

export function patch(id: string, data: Partial<Entry>) {
  const store = readStore();
  store[id] = { ...(store[id] || { id, title: '', url: '' }), ...data, id, updated: Date.now() };
  writeStore(store); notify(id);
  return store[id];
}
export function forget(id: string) { const store = readStore(); delete store[id]; writeStore(store); notify(id); }

export const inProgress = (e: Entry) => !e.read && (e.progress || 0) > 0.02 && (e.progress || 0) < 0.95;
export const percent = (e: Entry) => Math.round(Math.min(1, Math.max(0, e.progress || 0)) * 100);

export function importStore(text: string) {
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('formato');
  const current = readStore(); let count = 0;
  for (const [id, raw] of Object.entries<any>(parsed)) {
    if (!raw || typeof raw.title !== 'string' || !safeUrl(raw.url)) continue;
    current[id] = {
      id, title: raw.title.slice(0, 200), url: raw.url,
      category: typeof raw.category === 'string' ? raw.category.slice(0, 60) : undefined,
      minutes: Number.isFinite(raw.minutes) ? raw.minutes : undefined,
      saved: !!raw.saved, read: !!raw.read, offline: false, // o offline depende do aparelho, então não é importado
      progress: Number.isFinite(raw.progress) ? Math.min(1, Math.max(0, raw.progress)) : 0,
      updated: Number.isFinite(raw.updated) ? raw.updated : Date.now(),
    };
    count++;
  }
  writeStore(current); window.dispatchEvent(new CustomEvent('leitura:change'));
  return count;
}

// Cache de textos salvos para ler sem internet (criado pelo service worker).
export async function removeOffline(url: string) {
  try { const cache = await caches.open(SAVED_CACHE); await cache.delete(new URL(url, location.origin).href, { ignoreSearch: true }); } catch {}
}
export async function askWorker(message: Record<string, unknown>, timeout = 25000): Promise<{ ok: boolean }> {
  if (!('serviceWorker' in navigator)) throw new Error('sem service worker');
  const registration = await Promise.race([
    navigator.serviceWorker.ready,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('worker indisponível')), 6000)),
  ]);
  const worker = registration.active;
  if (!worker) throw new Error('worker inativo');
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => reject(new Error('tempo esgotado')), timeout);
    channel.port1.onmessage = (event) => { clearTimeout(timer); resolve(event.data); };
    worker.postMessage(message, [channel.port2]);
  });
}
