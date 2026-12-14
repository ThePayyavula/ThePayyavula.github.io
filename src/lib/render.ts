// Project markup lives here as plain strings so the server render and the
// in-browser refresh produce exactly the same HTML.

export type Lang = { name: string; bytes: number };

export type Repo = {
  name: string;
  description: string;
  url: string;
  homepage: string;
  language: string | null;
  stars: number;
  fork: boolean;
  pushedAt: string;
  createdAt: string;
  topics: string[];
  note?: string;
  image?: string;
  pin?: boolean;
  hidden?: boolean;
  languages?: Lang[];
  readme?: string;
  commits?: { message: string; date: string; url: string }[];
};

export type Overrides = {
  sortBy?: 'pushed' | 'created';
  showForks?: boolean;
  repos?: { name: string; note?: string; image?: string; hide?: boolean; pin?: boolean }[];
};

export type Model = { featured: Repo | null; rest: Repo[]; forks: Repo[] };

export function normalizeRepo(r: any): Repo {
  return {
    name: r.name,
    description: r.description ?? '',
    url: safeUrl(r.html_url),
    homepage: safeUrl(r.homepage ?? ''),
    language: r.language ?? null,
    stars: r.stargazers_count ?? 0,
    fork: !!r.fork,
    pushedAt: r.pushed_at ?? r.updated_at ?? '',
    createdAt: r.created_at ?? '',
    topics: r.topics ?? [],
  };
}

export function buildModel(all: Repo[], o: Overrides): Model {
  const byName = new Map((o.repos ?? []).map((x) => [x.name.toLowerCase(), x]));
  const key = o.sortBy === 'created' ? 'createdAt' : 'pushedAt';
  const repos = all
    .map((r) => {
      const x = byName.get(r.name.toLowerCase());
      if (!x) return r;
      return { ...r, note: x.note || undefined, image: safeUrl(x.image, true) || undefined, pin: !!x.pin, hidden: !!x.hide };
    })
    .filter((r) => !r.hidden)
    .sort((a, b) => Number(!!b.pin) - Number(!!a.pin) || b[key].localeCompare(a[key]));

  // A fork you add a note to or pin counts as your own project.
  const claimed = (r: Repo) => !r.fork || r.pin || r.note;
  const own = repos.filter(claimed);
  const forks = o.showForks === false ? [] : repos.filter((r) => !claimed(r));
  return { featured: own[0] ?? null, rest: own.slice(1), forks };
}

export function modelKey(m: Model) {
  return [m.featured?.name, m.featured?.pushedAt, ...m.rest.map((r) => r.name), '/', ...m.forks.map((r) => r.name)].join('|');
}

export function readmeExcerpt(md: string): string {
  if (!md) return '';
  const text = md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '');
  for (const block of text.split(/\n\s*\n/)) {
    const t = block.trim();
    if (!t || /^(#|[-*+|>]|\d+\.|!\[|\[!\[|={3,}|-{3,})/.test(t)) continue;
    let s = t
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (s.length < 40) continue;
    if (s.length > 260) s = s.slice(0, 260).replace(/\s+\S*$/, '') + '…';
    return s;
  }
  return '';
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// The logbook margin date: 2026·07
export function ym(iso: string) {
  return iso ? `${iso.slice(0, 4)}·${iso.slice(5, 7)}` : '';
}

export function longDate(iso: string) {
  if (!iso) return '';
  return `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
}

// Only plain web links (or paths on this site) ever reach an href or src.
// A repo homepage like "javascript:..." is dropped instead of rendered.
export function safeUrl(u: string | undefined, allowPath = false) {
  if (!u) return '';
  if (allowPath && /^\/(?!\/)/.test(u)) return u;
  try {
    const url = new URL(u);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

export function esc(s: string) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

// GitHub's own language colors, so each color means the language it does on GitHub.
const LANG_COLORS: Record<string, string> = {
  Python: '#3572A5', TypeScript: '#3178c6', JavaScript: '#f1e05a', HTML: '#e34c26',
  CSS: '#663399', SCSS: '#c6538c', Java: '#b07219', 'C++': '#f34b7d', C: '#555555',
  'C#': '#178600', Go: '#00ADD8', Rust: '#dea584', Kotlin: '#A97BFF', Swift: '#F05138',
  Dart: '#00B4AB', Shell: '#89e051', Dockerfile: '#384d54', 'Jupyter Notebook': '#DA5B0B',
  Vue: '#41b883', Svelte: '#ff3e00', Astro: '#ff5a03', CMake: '#DA3434', Makefile: '#427819',
  PLpgSQL: '#336790', Ruby: '#701516', PHP: '#4F5D95', MDX: '#fcb32c',
};
export const langColor = (name: string) => LANG_COLORS[name] ?? '#a3aab3';

export const ICON = {
  arrow:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
  star:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>',
};

const isVideo = (src: string) => /\.(mp4|webm|mov|m4v)$/i.test(src);

function langBreakdown(r: Repo) {
  let langs = r.languages?.length ? [...r.languages] : r.language ? [{ name: r.language, bytes: 1 }] : [];
  const total = langs.reduce((s, l) => s + l.bytes, 0);
  if (!total) return [];
  langs.sort((a, b) => b.bytes - a.bytes);
  const shown = langs.slice(0, 4).map((l) => ({ name: l.name, pct: (l.bytes / total) * 100 }));
  const rest = 100 - shown.reduce((s, l) => s + l.pct, 0);
  if (rest >= 0.5) shown.push({ name: 'Other', pct: rest });
  return shown;
}

function pct(n: number) {
  return n >= 10 ? n.toFixed(0) + '%' : n.toFixed(1) + '%';
}

export function featuredHTML(r: Repo) {
  const langs = langBreakdown(r);
  const text = r.note || r.description;
  const excerpt = r.readme && r.readme !== text ? r.readme : '';
  const media = r.image
    ? isVideo(r.image)
      ? `<video class="featured-shot" src="${esc(r.image)}" controls muted playsinline preload="metadata"></video>`
      : `<img class="featured-shot" src="${esc(r.image)}" alt="${esc(r.name)}, screenshot" loading="lazy" />`
    : '';
  const bar = langs.length
    ? `<div class="langbar" role="img" aria-label="Languages: ${esc(langs.map((l) => `${l.name} ${pct(l.pct)}`).join(', '))}">${langs
        .map((l) => `<span style="flex-grow:${l.pct.toFixed(2)};background:${l.name === 'Other' ? '#cdd2d8' : langColor(l.name)}"></span>`)
        .join('')}</div>
      <ul class="langs">${langs
        .map(
          (l) =>
            `<li><span class="dot" style="background:${l.name === 'Other' ? '#cdd2d8' : langColor(l.name)}"></span>${esc(l.name)} <span class="mono muted">${pct(l.pct)}</span></li>`,
        )
        .join('')}</ul>`
    : '';
  const topics = r.topics.slice(0, 4).map((t) => `<span class="tag mono">${esc(t)}</span>`).join('');
  return `<article class="featured">
    <div class="featured-head">
      <span class="featured-kicker">${r.pin ? 'Pinned project' : 'Latest on GitHub'}</span>
      <time class="mono muted" datetime="${esc(r.pushedAt)}">Updated ${longDate(r.pushedAt)}</time>
    </div>
    ${media}
    <h2 class="featured-name"><a href="${esc(r.url)}">${esc(r.name)}</a></h2>
    ${text ? `<p class="featured-desc">${esc(text)}</p>` : ''}
    ${excerpt ? `<p class="featured-readme">${esc(excerpt)}</p>` : ''}
    ${bar}
    ${r.commits?.length ? `<ol class="commits" aria-label="Latest commits">${r.commits
      .map((c) => `<li><time class="mono muted" datetime="${esc(c.date)}">${ym(c.date)}·${c.date.slice(8, 10)}</time><a href="${esc(c.url)}">${esc(c.message)}</a></li>`)
      .join('')}</ol>` : ''}
    <div class="featured-foot">
      <div class="featured-links">
        <a class="link" href="${esc(r.url)}">Repository ${ICON.arrow}</a>
        ${r.homepage ? `<a class="link" href="${esc(r.homepage)}">Live site ${ICON.arrow}</a>` : ''}
      </div>
      <div class="featured-meta">${topics}${r.stars ? `<span class="mono muted stars">${ICON.star}${r.stars}</span>` : ''}</div>
    </div>
  </article>`;
}

export function repoRowHTML(r: Repo) {
  const text = r.note || r.description;
  const meta = [
    r.language ? `<span><span class="dot" style="background:${langColor(r.language)}"></span>${esc(r.language)}</span>` : '',
    r.stars ? `<span class="stars">${ICON.star}${r.stars}</span>` : '',
    r.homepage ? `<a class="link" href="${esc(r.homepage)}">Live site ${ICON.arrow}</a>` : '',
  ]
    .filter(Boolean)
    .join('');
  return `<li class="entry">
    <div class="margin mono"><time datetime="${esc(r.pushedAt)}">${ym(r.pushedAt)}</time></div>
    <div class="entry-body">
      <h3 class="entry-title"><a href="${esc(r.url)}">${esc(r.name)}${ICON.arrow}</a></h3>
      ${text ? `<p class="entry-text">${esc(text)}</p>` : ''}
      ${meta ? `<p class="entry-meta mono">${meta}</p>` : ''}
    </div>
  </li>`;
}

export function repoListHTML(repos: Repo[]) {
  return repos.map(repoRowHTML).join('');
}

export function forksHTML(forks: Repo[]) {
  if (!forks.length) return '';
  return `<p class="forks"><span class="muted forks-label">Forks</span><span>${forks
    .map((f) => `<a class="link" href="${esc(f.url)}">${esc(f.name)}</a>`)
    .join('<span class="muted">, </span>')}</span></p>`;
}
