import { getCollection, type CollectionEntry } from 'astro:content';
import siteConfig from '../../site.config.mjs';
export type Post = CollectionEntry<'posts'>;
export type Category = { name: string; slug: string; color: string; description: string };
export const categories: Category[] = siteConfig.categories;
export const slugify = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function path(route = '') { return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${route.replace(/^\//, '')}`; }
export const postPath = (post: Post) => path(`textos/${post.id}/`);
export const absolute = (route = '') => new URL(path(route), import.meta.env.SITE).href;
export const imagePath = (url: string) => url.startsWith('/') && !url.startsWith('//') ? path(url) : url;
export const dateLabel = (date: Date) => new Intl.DateTimeFormat('pt-BR', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date);
export const shortDate = (date: Date) => new Intl.DateTimeFormat('pt-BR', {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(date).replace(/ de /g,' ');
export function plainText(body = '') { return body.replace(/```[\s\S]*?```/g, ' ').replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, ' ').replace(/[#*_~`>|]/g, ' ').replace(/\s+/g,' ').trim(); }
export const readingTime = (post: Post) => Math.max(1, Math.ceil(plainText(post.body).split(/\s+/).filter(Boolean).length / (siteConfig.features.wordsPerMinute || 200)));
export const getPosts = async () => (await getCollection('posts', ({ data }) => !data.draft)).sort((a,b) => b.data.date.valueOf()-a.data.date.valueOf() || a.id.localeCompare(b.id));
export const authorRepository = () => typeof __AUTHOR_REPOSITORY__ === 'string' ? __AUTHOR_REPOSITORY__ : siteConfig.repository;
export const safeLink = (url: string) => /^(https:\/\/|mailto:)/i.test(url);
export function allTags(posts: Post[]) { return [...new Set(posts.flatMap(p => p.data.tags))].sort((a,b)=>a.localeCompare(b,'pt-BR')); }

export const isExternal = (url: string) => /^https?:\/\//i.test(url);
export const href = (url: string) => (isExternal(url) || /^mailto:/i.test(url) ? url : path(url));
export const fill = (text = '') => text
  .replaceAll('{author}', siteConfig.author).replaceAll('{bio}', siteConfig.bio).replaceAll('{brand}', siteConfig.brand.name)
  .replaceAll('{feed}', path('feed.xml')).replaceAll('{links}', path('links/')).replaceAll('{textos}', path('textos/')).replaceAll('{sobre}', path('sobre/'));

export type Dossie = { slug: string; title: string; description: string };
export const dossies: Dossie[] = siteConfig.dossies || [];
export const dossieOf = (slug?: string) => dossies.find(d => d.slug === slug);
export const postsOfDossie = (posts: Post[], slug: string) => posts
  .filter(p => p.data.dossie === slug)
  .sort((a, b) => (a.data.dossieOrder ?? 999) - (b.data.dossieOrder ?? 999) || a.data.date.valueOf() - b.data.date.valueOf());
export const navItems = (where: 'header' | 'footer') => siteConfig.nav.filter((item: { hidden?: boolean; where?: string; feature?: string }) =>
  !item.hidden && (!item.where || item.where === 'both' || item.where === where) && (!item.feature || (siteConfig.features as Record<string, boolean>)[item.feature] !== false));
