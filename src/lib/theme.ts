import config from '../../site.config.mjs';

// Gera o CSS de tema a partir do site.config.mjs.
// O prefixo ":root:root" dobra a especificidade e garante que estes valores
// vençam o global.css, independentemente da ordem em que os estilos carregam.
const safe = (value: string) => String(value).replace(/<\/style/gi, '');
const decl = (values: Record<string, string | null | undefined>) =>
  Object.entries(values).filter(([, v]) => v).map(([k, v]) => `--${k}:${safe(v as string)}`).join(';');

export function themeCss(): string {
  const t: any = config.theme;
  const light = decl({
    background: t.light.background, surface: t.light.surface, text: t.light.text,
    muted: t.light.muted, line: t.light.line, feature: t.light.feature,
    gray: t.light.hover, 'soft-yellow': t.light.softAccent,
    serif: t.fonts.serif, sans: t.fonts.sans,
    'radius-small': t.radius.small, 'radius-medium': t.radius.medium, 'radius-large': t.radius.large,
  });
  const dark = decl({
    background: t.dark.background, surface: t.dark.surface, text: t.dark.text,
    muted: t.dark.muted, line: t.dark.line, feature: t.dark.feature,
    gray: t.dark.hover, 'soft-yellow': t.dark.softAccent,
  });

  let accentLight = '', accentDark = '', accentRules = '';
  for (const [rawName, a] of Object.entries<any>(t.accents)) {
    const n = rawName.replace(/[^a-z0-9-]/gi, '');
    if (!n) continue;
    accentLight += `--${n}:${safe(a.color)};--${n}-ink:${safe(a.ink || a.color)};`;
    accentDark += `--${n}-ink:${safe(a.inkDark || a.ink || a.color)};${a.colorDark ? `--${n}:${safe(a.colorDark)};` : ''}`;
    accentRules += `.category-badge.${n}{color:var(--${n}-ink)}.category-badge.${n}:before{background:var(--${n})}`
      + `.category-row i.${n}{background:var(--${n})}.category-tile.${n}:hover{border-color:var(--${n})}`
      + `.category-tile.${n} .tile-mark{background:var(--${n})}`;
  }

  const prose = t.prose?.size || t.prose?.lineHeight
    ? `:root .prose{${t.prose.size ? `font-size:${safe(t.prose.size)};` : ''}${t.prose.lineHeight ? `line-height:${safe(t.prose.lineHeight)};` : ''}}`
    : '';

  return `:root:root{${light};${accentLight}}`
    + `:root:root[data-theme=dark]{${dark};${accentDark}}`
    + accentRules
    + `.brand-logo{height:44px;width:auto;max-width:180px;object-fit:contain}`
    + prose
    + safe((config as any).customCss || '');
}
