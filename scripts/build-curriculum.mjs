// Builds src/data/curriculum.json: every class, subject and topic by term, with
// what pupils learn in each topic taken from the NaCCA content standards.
//
//   npm run curriculum                 downloads the latest standards
//   node scripts/build-curriculum.mjs path/to/curriculum_b1_b9.csv
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import {
  BECE_TOPIC, JHS_BASIS, JHS_HEADINGS, JHS_SUBJECTS, KG_BASIS, KG_CLASSES, ORDER_BASIS, PRIMARY_SUBJECTS,
} from './curriculum-plan.mjs';

export const DATA_URL =
  'https://raw.githubusercontent.com/josephstanley7/ghana-basic-curriculum/main/data/curriculum_b1_b9.csv';
const OUTPUT = new URL('../src/data/curriculum.json', import.meta.url);
const MAX_LEARN = 6;

export function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field.replace(/\r$/, '')); rows.push(row); row = []; field = ''; }
    else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter((r) => r.length === head.length)
    .map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

/** Turns a content standard into a short line a parent can read. */
export function tidyStandard(raw) {
  let s = raw.normalize('NFKC')
    .replace(/\bC ?ONTI?[’'] ?D\b.*$|\)? ?COND$/i, (m) => (m.startsWith(')') ? ')' : ''))
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s*B\d\.\d+\.\d+[\d.]*.*$/, '')
    .replace(/\s+/g, ' ')
    .replace(/^[^\p{L}\p{N}(]+/u, '')
    .replace(/(\w)- (?=\w)/g, '$1-')
    .replace(/(\d) ?, ?(?=\d{3}\b)/g, '$1,')
    .replace(/ ([.,;)])/g, '$1')
    .replace(/ \d\.$/, '')
    .replace(/[.;:,\s]+$/, '')
    .trim();
  s = s
    .replace(/^(?:design )?(?:demonstrate|show|exhibit) (?:an? )?(?:understanding|knowledge)(?: and (?:the )?(?:use|skills?|understanding))? (?:of|on|about) (?=how\b)/i, '')
    .replace(/^(?:design )?(?:demonstrate|show|exhibit) (?:an? |the )?(?:understanding|knowledge) (?:of|on|about) (?:the concept of )?/i, 'Understand ')
    .replace(/^(?:demonstrate|show) how to /i, '')
    .replace(/^Understand (how to )/i, '$1');
  if (/^how to /i.test(s)) s = s.replace(/^how to /i, '');
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}

const key = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

function learnFrom(rows) {
  const out = [];
  for (const r of rows) {
    const s = tidyStandard(r.content_standard);
    if (s.length < 8) continue;
    const k = key(s);
    const same = out.findIndex((o) => { const a = key(o); return a.startsWith(k) || k.startsWith(a); });
    if (same < 0) out.push(s);
    else if (s.length > out[same].length) out[same] = s;
  }
  return out.slice(0, MAX_LEARN);
}

/** "B5.1.2.3" -> "1.2", the strand and sub-strand the standard belongs to. */
const codeOf = (r) => (r.content_standard_code.match(/^B\d\.(\d+\.\d+)/) || [])[1] ?? '';

function matcher(m) {
  if (m instanceof RegExp) return (r) => m.test(r.sub_strand_name.trim());
  const list = Array.isArray(m) ? m : [m];
  return (r) => list.some((c) => (c.endsWith('.') ? codeOf(r).startsWith(c) : codeOf(r) === c));
}

/** Splits topics into three terms of roughly equal teaching load, in curriculum order. */
function spreadOverTerms(topics) {
  const total = topics.reduce((n, t) => n + t.weight, 0);
  let done = 0;
  for (const t of topics) {
    t.terms = [Math.min(3, Math.floor(((done + t.weight / 2) / total) * 3) + 1)];
    done += t.weight;
  }
}

function primarySubject(subject, year, rows, unused) {
  const plan = subject.plan(year);
  if (!plan || !rows.length) return null;
  const topics = plan.map(([name, m, terms, points]) => {
    const hits = rows.filter(matcher(m));
    hits.forEach((r) => unused.delete(r));
    return { name, terms, learn: points ?? learnFrom(hits), weight: hits.length };
  }).filter((t) => t.weight);
  if (topics.length && topics.every((t) => !t.terms)) spreadOverTerms(topics);
  if (!topics.every((t) => t.terms)) throw new Error(`${subject.name} Basic ${year}: a topic has no term`);
  return { name: subject.name, basis: subject.basis(year), topics };
}

const STOP = new Set(['the', 'and', 'of', 'in', 'to', 'for', 'a', 'an', 'our', 'introduction', 'with', 'use']);
const words = (s) => new Set(
  s.toLowerCase().normalize('NFKC').replace(/[’'‘]/g, '').replace(/isation/g, 'ization').replace(/[^\p{L}\p{N}]+/gu, ' ')
    .split(' ').filter((w) => w.length > 1 && !STOP.has(w)).map((w) => w.replace(/(ies|ing|s|y|e)$/, '').slice(0, 9)),
);
function likeness(a, b) {
  const x = words(a), y = words(b);
  let both = 0;
  x.forEach((w) => { if (y.has(w)) both++; });
  return (2 * both) / (x.size + y.size || 1);
}

function jhsSubject(subject, year, rows, log) {
  const names = [...new Set(rows.map((r) => r.sub_strand_name))].filter((n) => n.trim());
  if (subject.years === 'order') {
    const topics = [...new Set(rows.map(codeOf))].filter(Boolean).map((c) => {
      const hits = rows.filter((r) => codeOf(r) === c);
      const n = hits[0].sub_strand_name.replace(/\s+/g, ' ').toLowerCase();
      return { name: n[0].toUpperCase() + n.slice(1), learn: learnFrom(hits), weight: hits.length };
    });
    if (!topics.length) return null;
    spreadOverTerms(topics);
    return { name: subject.name, basis: ORDER_BASIS, topics };
  }
  const topics = [];
  subject.years[year].forEach((list, i) => list.forEach((name) => {
    const seen = topics.find((t) => t.name === name);
    if (seen) { seen.terms.push(i + 1); return; }
    const fixed = JHS_HEADINGS[name];
    const best = fixed !== undefined ? [fixed ? 1 : 0, names.find((n) => fixed?.test(n)) ?? ''] : names.map((n) => [likeness(name, n), n]).sort((a, b) => b[0] - a[0])[0] ?? [0, ''];
    const ok = best[0] >= 0.5;
    log.push(`${ok ? '  ' : '??'} JHS ${year - 6} ${subject.name}: ${name} <- ${best[1]} (${best[0].toFixed(2)})`);
    topics.push({ name, terms: [i + 1], learn: ok ? learnFrom(rows.filter((r) => r.sub_strand_name === best[1])) : [] });
  }));
  if (year === 9) topics.push({ name: BECE_TOPIC, terms: [3], learn: [] });
  return { name: subject.name, basis: subject.basis?.[year] ?? JHS_BASIS, topics };
}

export function buildCurriculum(csvText, log = []) {
  const all = parseCsv(csvText);
  if (all.length < 3000) throw new Error(`Only ${all.length} rows of standards; the download looks incomplete.`);
  const rowsFor = (source, y) => all.filter((r) => r.subject === source && r.class_level === `Basic ${y}`);
  const clean = (s) => ({ ...s, topics: s.topics.map(({ name, terms, learn }) => ({ name, terms, learn })) });
  const classes = [];
  for (const y of [1, 2]) {
    classes.push({ id: `kg${y}`, name: `KG ${y}`, level: 'KG', subjects: KG_CLASSES[y].map((s) => ({ name: s.name, basis: KG_BASIS, topics: s.topics })) });
  }
  for (let y = 1; y <= 6; y++) {
    const subjects = PRIMARY_SUBJECTS.map((s) => {
      const rows = rowsFor(s.source, y);
      const unused = new Set(rows);
      const built = primarySubject(s, y, rows, unused);
      if (built) for (const n of new Set([...unused].map((r) => `${codeOf(r)} ${r.sub_strand_name}`))) log.push(`-- Basic ${y} ${s.name}: not used: ${n}`);
      return built;
    }).filter(Boolean);
    classes.push({ id: `b${y}`, name: `Basic ${y}`, level: 'Primary', subjects: subjects.map(clean) });
  }
  for (let y = 7; y <= 9; y++) {
    classes.push({ id: `jhs${y - 6}`, name: `JHS ${y - 6}`, level: 'JHS', subjects: JHS_SUBJECTS.map((s) => jhsSubject(s, y, rowsFor(s.source, y), log)).filter(Boolean).map(clean) });
  }
  for (const c of classes) for (const s of c.subjects) if (!s.topics.length) throw new Error(`${c.name} ${s.name} has no topics`);
  return { classes };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let csv;
  if (process.argv[2] && !process.argv[2].startsWith('-')) csv = await readFile(process.argv[2], 'utf8');
  else {
    const res = await fetch(DATA_URL, { signal: AbortSignal.timeout(60_000) });
    if (!res.ok) throw new Error(`Could not download the standards: HTTP ${res.status}`);
    csv = await res.text();
  }
  const log = [];
  const data = buildCurriculum(csv, log);
  await writeFile(OUTPUT, JSON.stringify(data, null, 1) + '\n');
  if (process.argv.includes('--verbose')) console.log(log.join('\n'));
  const topics = data.classes.flatMap((c) => c.subjects.flatMap((s) => s.topics));
  console.log(`Wrote ${data.classes.length} classes, ${data.classes.reduce((n, c) => n + c.subjects.length, 0)} subjects, ${topics.length} topics.`);
}
