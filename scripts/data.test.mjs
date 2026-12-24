import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parseCsv, tidyStandard } from './build-curriculum.mjs';
import { calendarAlert, calmTitle, headlineAlerts, mergeNotices, readGes, readNacca, readSource } from './update-ges-data.mjs';

const json = async (f) => JSON.parse(await readFile(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const reply = (status, body) => async () => new Response(body, { status });
const GES = { url: 'https://ges.gov.gh/', read: readGes, looksRight: (t) => t.includes('article.php') };

test('every class has subjects with topics in each term', async () => {
  const { classes } = await json('curriculum.json');
  assert.equal(classes.length, 11);
  for (const c of classes) for (const term of [1, 2, 3]) {
    const subjects = c.subjects.filter((s) => s.topics.some((t) => t.terms.includes(term)));
    assert.ok(subjects.length >= (c.level === 'KG' ? 5 : 9), `${c.name} term ${term}`);
  }
});

test('calendar dates run in order', async () => {
  for (const y of (await json('school-calendar.json')).years) {
    const dates = y.terms.flatMap((t) => [t.start, t.end]);
    assert.deepEqual(dates, [...dates].sort());
  }
});

test('reads GES headlines and ignores links to other sites', () => {
  const card = (t, u) => `<h3>${t}</h3><p>x</p><a href="${u}">Read More</a>`;
  const items = readGes(card('GES SIGNS 17TH MOU ON THE CURRICULUM', 'https://ges.gov.gh/article.php?slug=a') + card('Bad', 'https://evil.example/article.php?slug=b'));
  assert.deepEqual(items[0], { source: 'GES', title: 'GES Signs 17th MOU on the Curriculum', url: 'https://ges.gov.gh/article.php?slug=a' });
  assert.equal(items[1].url, null);
});

test('reads NaCCA feed items', () => {
  const [i] = readNacca('<rss><item><title>Teachers&#8217; <![CDATA[guide]]></title><link>https://nacca.gov.gh/x/</link></item></rss>');
  assert.deepEqual(i, { source: 'NaCCA', title: 'Teachers’ guide', url: 'https://nacca.gov.gh/x/' });
});

test('a refusal or visitor check is reported, never read', async () => {
  await assert.rejects(readSource(GES, reply(403, '<h3>x</h3>')), /HTTP 403/);
  await assert.rejects(readSource(GES, reply(200, '<title>One moment, please...</title>')), /visitor check/);
  await assert.rejects(readSource(GES, reply(200, '<p>redesigned</p>')), /expected page/);
});

test('keeps the last headlines of a source that failed', () => {
  const old = { items: [{ source: 'GES', title: 'Old', url: 'u' }, { source: 'NaCCA', title: 'Old N', url: 'n' }] };
  const { items } = mergeNotices(old, { GES: [{ source: 'GES', title: 'New', url: 'v' }] });
  assert.deepEqual(items.map((i) => i.title), ['New', 'Old N']);
});

test('reminds the school before the calendar runs out', () => {
  const c = { years: [{ year: '2026/2027', terms: [{ end: '2027-07-22' }] }] };
  assert.equal(calendarAlert(c, '2027-01-10'), null);
  assert.match(calendarAlert(c, '2027-06-10').title, /2027\/2028/);
});

test('flags headlines about the curriculum or calendar', () => {
  const items = ['New curriculum for basic schools', 'Sports day'].map((title) => ({ title, source: 'GES', url: 'u' }));
  assert.equal(headlineAlerts(items).length, 1);
});

test('tidies text', () => {
  assert.equal(calmTitle('Use of Unapproved Items.'), 'Use of Unapproved Items.');
  assert.equal(tidyStandard('Demonstrate understanding of diphthongs CONT’D'), 'Understand diphthongs');
  assert.deepEqual(parseCsv('a,b\n"x, ""y""",2\n'), [{ a: 'x, "y"', b: '2' }]);
});
