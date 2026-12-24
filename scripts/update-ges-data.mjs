// Runs on a schedule (.github/workflows/update-ges-data.yml).
//  1. Refreshes src/data/official-notices.json with headlines from GES and NaCCA.
//  2. Raises a GitHub issue when a person needs to act: a new curriculum or school
//     calendar has been announced, or the dates on the site are about to run out.
//
// Both websites sometimes show a visitor check, or refuse automated readers. This
// script never tries to get past that: it keeps the last good headlines and tries
// again on the next run.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const NOTICES = new URL('../src/data/official-notices.json', import.meta.url);
const CALENDAR = new URL('../src/data/school-calendar.json', import.meta.url);
const MAX_PER_SOURCE = 4;
const WATCH = /curricul|calendar|syllab|scheme of learning|academic year|re-?open/i;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => {
    if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? m;
    const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1));
    return n > 31 && n < 0x110000 ? String.fromCodePoint(n) : ' ';
  });

const KEEP = new Set(['GES', 'NACCA', 'MOU', 'STEM', 'BECE', 'WASSCE', 'WAEC', 'SHS', 'JHS', 'KG', 'ICT', 'PTA', 'CEO', 'USA', 'UK', 'AI', 'NTC', 'PLC']);
/** Rewrites an all-capitals headline as ordinary text. */
export function calmTitle(raw) {
  const s = decode(raw).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  const letters = s.replace(/[^A-Za-z]/g, '');
  if (!letters || letters.replace(/[^A-Z]/g, '').length / letters.length < 0.7) return s;
  return s.split(' ').map((w, i) => {
    const bare = w.replace(/[^A-Z]/g, '');
    if (KEEP.has(bare)) return bare === 'NACCA' ? w.replace('NACCA', 'NaCCA') : w;
    const low = w.toLowerCase();
    return i && /^(and|of|the|in|to|for|on|at|a|an|by|with|from)$/.test(low) ? low : low.replace(/^[^a-z\d]*[a-z]/, (c) => c.toUpperCase());
  }).join(' ');
}

function officialUrl(raw, host) {
  try {
    const u = new URL(decode(raw).trim());
    return u.protocol === 'https:' && u.hostname === host ? u.href : null;
  } catch { return null; }
}

export function readGes(html) {
  const out = [];
  for (const m of html.matchAll(/<h3[^>]*>([\s\S]{1,400}?)<\/h3>(?:(?!<h3)[\s\S]){0,1500}?href="([^"]*article\.php\?slug=[^"]+)"/g)) {
    out.push({ source: 'GES', title: calmTitle(m[1]), url: officialUrl(m[2], 'ges.gov.gh') });
  }
  return out;
}

export function readNacca(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
    source: 'NaCCA',
    title: calmTitle(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
    url: officialUrl(item.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? '', 'nacca.gov.gh'),
  }));
}

const SOURCES = [
  { name: 'GES', url: 'https://ges.gov.gh/', read: readGes, looksRight: (t) => /article\.php\?slug=/.test(t) },
  { name: 'NaCCA', url: 'https://nacca.gov.gh/feed/', read: readNacca, looksRight: (t) => /<rss[\s>]/.test(t) },
];

export async function readSource(source, get = fetch) {
  const res = await get(source.url, {
    headers: { 'user-agent': 'school-website-notice-reader/1.0' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`refused the request (HTTP ${res.status})`);
  const text = await res.text();
  if (/<title>One moment, please/i.test(text)) throw new Error('showed a visitor check');
  if (!source.looksRight(text)) throw new Error('did not return the expected page');
  const items = source.read(text).filter((i) => i.url && i.title.length > 5 && i.title.length < 250);
  if (!items.length) throw new Error('had no headlines we could read');
  return items;
}

export function mergeNotices(old, fresh) {
  const items = SOURCES.flatMap(({ name }) => (fresh[name] ?? old.items.filter((i) => i.source === name)).slice(0, MAX_PER_SOURCE));
  return { items: items.map(({ source, title, url }) => ({ source, title, url })) };
}

/** Warns two months before the last date on the site, while there is time to act. */
export function calendarAlert(calendar, today) {
  const last = calendar.years.at(-1);
  const ends = last.terms.at(-1).end;
  const daysLeft = (Date.parse(ends) - Date.parse(today)) / 86_400_000;
  if (daysLeft > 60) return null;
  const y = Number(last.year.slice(0, 4)) + 1;
  return {
    title: `Add the ${y}/${y + 1} GES school calendar`,
    body: `The dates on the website stop on ${ends}. When GES publishes the ${y}/${y + 1} calendar for basic schools, add it to \`src/data/school-calendar.json\`. The calendar, news, current term and BECE date will all follow from it.`,
  };
}

export function headlineAlerts(items) {
  return items.filter((i) => WATCH.test(i.title)).map((i) => ({
    title: `Check official notice: ${i.title}`.slice(0, 200),
    body: `${i.source} has published a notice that may affect the curriculum or the school calendar:\n\n${i.url}\n\nIf it does, update \`scripts/curriculum-plan.mjs\` or \`src/data/school-calendar.json\`. Otherwise close this issue; it will not be raised again.`,
  }));
}

async function raiseIssues(alerts) {
  const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repo } = process.env;
  if (!token || !repo) {
    alerts.forEach((a) => console.log(`Needs attention: ${a.title}`));
    return;
  }
  const api = async (path, init) => {
    const res = await fetch(`https://api.github.com/repos/${repo}${path}`, {
      ...init, headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json' },
    });
    if (!res.ok) throw new Error(`GitHub issues: HTTP ${res.status}`);
    return res.json();
  };
  const known = new Set();
  for (let page = 1; ; page++) {
    const batch = await api(`/issues?state=all&per_page=100&page=${page}`);
    batch.forEach((i) => known.add(i.title));
    if (batch.length < 100) break;
  }
  for (const a of alerts) {
    if (known.has(a.title)) continue;
    await api('/issues', { method: 'POST', body: JSON.stringify(a) });
    console.log(`Opened issue: ${a.title}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const before = await readFile(NOTICES, 'utf8');
  const fresh = {};
  await Promise.all(SOURCES.map(async (s) => {
    try {
      fresh[s.name] = await readSource(s);
      console.log(`${s.name}: read ${fresh[s.name].length} headlines.`);
    } catch (e) {
      console.log(`${s.name}: ${e.message}. Keeping the last headlines.`);
    }
  }));
  const after = JSON.stringify(mergeNotices(JSON.parse(before), fresh), null, 2) + '\n';
  if (after !== before) await writeFile(NOTICES, after);
  console.log(after === before ? 'No new headlines.' : 'Headlines updated.');

  const calendar = JSON.parse(await readFile(CALENDAR, 'utf8'));
  const alerts = headlineAlerts(Object.values(fresh).flat());
  const due = calendarAlert(calendar, new Date().toISOString().slice(0, 10));
  await raiseIssues(due ? [due, ...alerts] : alerts);
}
