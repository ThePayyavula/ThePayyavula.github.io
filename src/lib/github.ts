// Talks to the public GitHub API. Runs at build time and again in the browser,
// so a repo you create today shows up before the next rebuild.
import { normalizeRepo, readmeExcerpt, safeUrl, type Repo } from './render';

const API = 'https://api.github.com';

async function get(path: string, headers: Record<string, string>, raw = false) {
  const res = await fetch(API + path, {
    headers: {
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      ...headers,
    },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
  return raw ? res.text() : res.json();
}

export async function fetchRepos(user: string, headers: Record<string, string> = {}): Promise<Repo[]> {
  if (!/^[A-Za-z0-9-]{1,39}$/.test(user)) throw new Error('Invalid GitHub username');
  const raw = await get(`/users/${user}/repos?type=owner&sort=pushed&per_page=100`, headers);
  return (raw as any[]).map(normalizeRepo);
}

export async function fetchRepoDetails(
  user: string,
  repo: Repo,
  headers: Record<string, string> = {},
): Promise<Repo> {
  const [languages, readme, commits] = await Promise.all([
    get(`/repos/${user}/${encodeURIComponent(repo.name)}/languages`, headers).catch(() => ({})),
    get(`/repos/${user}/${encodeURIComponent(repo.name)}/readme`, headers, true).catch(() => ''),
    get(`/repos/${user}/${encodeURIComponent(repo.name)}/commits?per_page=3`, headers).catch(() => []),
  ]);
  return {
    ...repo,
    languages: Object.entries(languages as Record<string, number>).map(([name, bytes]) => ({ name, bytes })),
    readme: readmeExcerpt(readme as string),
    commits: (commits as any[]).map((c) => ({
      message: String(c.commit?.message ?? '').split('\n')[0].slice(0, 90),
      date: c.commit?.author?.date ?? '',
      url: safeUrl(c.html_url),
    })),
  };
}
