const assert = require('node:assert/strict');
const { existsSync, readFileSync, statSync } = require('node:fs');
const { test } = require('node:test');
const { pathToFileURL } = require('node:url');

const root = pathToFileURL(__dirname + '/');
const pages = ['index.html', 'quellen/index.html'];
const read = page => readFileSync(new URL(page, root), 'utf8');

test('the pages and their assets are available from relative paths', () => {
  for (const page of pages) {
    const url = new URL(page, root);
    const html = readFileSync(url, 'utf8');
    assert.match(html, /<h1[\s>]/, page);
    assert.match(html, /<link rel="stylesheet" href="(?:\.\.\/)?public\/style\.css">/, page);

    for (const [, path] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https?:|#)/.test(path)) continue;
      assert.ok(!path.startsWith('/'), path);
      assert.ok(statSync(new URL(path, url)).size > 0, path);
    }
  }
});

test('the old chapter pages are gone and nothing links to them', () => {
  for (const dir of ['industrialisierung', 'energie', 'emissionen', 'fazit']) {
    assert.ok(!existsSync(new URL(`${dir}/index.html`, root)), dir);
    for (const page of pages) assert.doesNotMatch(read(page), new RegExp(`href="(?:\\.\\./)?${dir}/`), page);
  }
});

test('the homepage follows the table of contents', () => {
  const html = read('index.html');
  const steps = ['ausgangslage', 'geografie', 'reformen', 'branchen', 'exporte', 'entwicklung', 'energie'];
  const order = ['einstieg',
    'indien', ...steps.map(step => `indien-${step}`),
    'china', ...steps.map(step => `china-${step}`),
    'vergleich', 'vergleich-kriterien', 'quintessenz', 'schweiz',
    'fazit', 'leitfragen'];
  assert.match(html, new RegExp(order.map(id => `<section class="[^"]+" id="${id}" data-nav-label="[^"]+"`).join('[\\s\\S]*')));
  assert.equal((html.match(/<section class="chapter[ "]/g) ?? []).length, 4);
  assert.equal((html.match(/<section class="subsection"/g) ?? []).length, 18);
  assert.equal(new Set(html.match(/\sid="[^"]+"/g)).size, (html.match(/\sid="[^"]+"/g) ?? []).length, 'ids are unique');

  // Both deepdives show the same measures in the same order.
  const measures = country => [...html.split(`id="${country}"`)[1].split('</section>\n  </section>')[0]
    .matchAll(/<dt>([^<]+)<\/dt><dd class="metric-value">[^]*?<dd class="metric-unit">([^<]+)<\/dd>/g)]
    .map(([, label, unit]) => `${label} | ${unit}`);
  assert.ok(measures('indien').length >= 20);
  assert.deepEqual(measures('indien'), measures('china'));

  // Main question plus exactly three Leitfragen, answered in the Fazit.
  assert.match(html, /class="question-main">[^]*?Agrargesellschaften/);
  assert.equal((html.match(/<li><span class="question-label">Leitfrage \d/g) ?? []).length, 3);
  assert.equal((html.match(/<span class="answer-label">Leitfrage \d<\/span>/g) ?? []).length, 3);
  assert.match(html, /<a href="quellen\/index\.html">/);
});

test('the scroll navigation has a unique label for every chapter and subsection', () => {
  const html = read('index.html');
  const js = readFileSync(new URL('public/bewegung.js', root), 'utf8');
  assert.match(js, /querySelectorAll\('\[data-nav-label\]'\)/);
  let chapter = '';
  const keys = [...html.matchAll(/<section class="([^"]+)" id="([^"]+)" data-nav-label="([^"]+)"/g)].map(([, cls, id, label]) => {
    if (/\bchapter\b/.test(cls)) chapter = label;
    return `${chapter}/${label}`;
  });
  assert.equal(keys.length, 23);
  assert.equal(new Set(keys).size, keys.length, 'labels are unique within their chapter');
});

test('the homepage keeps its interactive elements', () => {
  const html = read('index.html');
  assert.equal((html.match(/class="hero-flag"/g) ?? []).length, 2);
  assert.equal((html.match(/class="hero-people"/g) ?? []).length, 2);
  assert.equal((html.match(/class="plot-index" type="range"/g) ?? []).length, 5);
  // Weltkarte: 2 Länder und 4 Orte. Je eine Länderkarte: das Land und 2 Orte, mit eigener Auswahl.
  assert.equal((html.match(/data-map-place="\w+" role="button" tabindex="0"/g) ?? []).length, 12);
  for (const [id, places] of [['indien', ['india', 'nhava', 'bengaluru']], ['china', ['china', 'shenzhen', 'yangshan']]]) {
    const geo = html.slice(html.indexOf(`id="${id}-geografie"`), html.indexOf(`id="${id}-reformen"`));
    assert.match(geo, /<svg class="world-map-graphic locator-graphic"/, id);
    assert.doesNotMatch(geo, /<img /, id);
    for (const place of places) assert.match(geo, new RegExp(`data-map-place="${place}" role="button" tabindex="0" aria-controls="${id}-karte-auswahl"`), place);
    assert.match(geo, new RegExp(`class="map-selection" id="${id}-karte-auswahl" aria-live="polite"`), id);
  }
  // Wiederhergestellte Bewegungen aus der alten Startseite.
  assert.match(html, /id="vergleich-kriterien"[^]*class="baseline-box story-card" data-reveal[^]*class="energy-pair" data-spread[^]*id="co2-vergleich"/);
  assert.match(html, /id="quintessenz"[^]*class="export-scenes" data-spread>[^]*bengaluru\.webp[^]*textilfabrik\.webp[^]*id="schweiz"/);
  assert.equal((html.match(/<button type="button" class="flow-icon"/g) ?? []).length, 6);
  assert.match(html, /<dialog class="story-info" id="story-info"/);
  assert.match(html, /data-count="13862"/);
  assert.match(html, /data-count="2702"/);
  for (const [, ids] of html.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g)) {
    for (const id of ids.split(' ')) assert.match(html, new RegExp(`id="${id}"`), id);
  }
});

test('the CO₂ comparison includes its units, sources and values', () => {
  const html = read('index.html');
  const js = readFileSync(new URL('public/bewegung.js', root), 'utf8');
  assert.match(html, /<script src="public\/bewegung\.js" defer><\/script>/);
  assert.match(js, /querySelector\('#co2-vergleich'\)/);
  assert.match(html, /id="vergleich-kriterien"[^]*id="co2-vergleich"[^]*id="quintessenz"/);
  // Die Auswahl wechselt sofort, darum gibt es keinen Absenden-Knopf.
  assert.match(html, /<form action="#co2-vergleich" method="get" class="metric-form" hidden>\s*<label for="kennzahl">[^<]+<\/label>\s*<select id="kennzahl" name="kennzahl">[^]*?<\/select>\s*<\/form>/);
  assert.match(html, /<details data-kennzahl="gesamt"[^>]*>[\s\S]*?grapher\/annual-co2-emissions-per-country/);
  assert.match(html, /<details data-kennzahl="pro-kopf" hidden[^>]*>[\s\S]*?grapher\/co-emissions-per-capita/);
  assert.match(html, /<div data-kennzahl="gesamt">[\s\S]*?Milliarden Tonnen[\s\S]*?2024<\/th><td>3\.18<\/td><td>12\.40/);
  assert.match(html, /<div data-kennzahl="pro-kopf" hidden>[\s\S]*?Tonnen pro Kopf[\s\S]*?2024<\/th><td>2\.19<\/td><td>8\.74/);
  assert.doesNotMatch(html, /pro Person/);
});

test('in-page links and labels point to existing ids', () => {
  const html = read('index.html');
  for (const [, id] of html.matchAll(/(?:href="#|<label for=")([^"]+)"/g)) {
    assert.match(html, new RegExp(`\\sid="${id}"`), id);
  }
});

test('the same figures show the same values everywhere', () => {
  const html = read('index.html');
  const fazit = html.slice(html.indexOf('id="leitfragen"'));
  // CO₂ 2024: metric rows, widget table and Fazit.
  assert.match(html, /<dt>CO₂ gesamt<\/dt><dd class="metric-value"><span class="sr-only">3\.18<\/span><span class="count-up" data-count="3\.18"/);
  assert.match(html, /<dt>CO₂ gesamt<\/dt><dd class="metric-value"><span class="sr-only">12\.40<\/span><span class="count-up" data-count="12\.40"/);
  assert.match(fazit, /auf 3\.18 Milliarden Tonnen[^<]*auf 12\.40 Milliarden Tonnen/);
  // Count-ups match the comparison table (Einwohner 1990, BIP pro Kopf 2025).
  const table = html.slice(html.indexOf('id="kriterien-caption"'));
  for (const [count, shown] of [['865', '865'], ['1135', '1’135'], ['2702', '2’702'], ['13862', '13’862']]) {
    assert.match(html, new RegExp(`data-count="${count}"`), count);
    assert.match(table, new RegExp(`<td class="value-(?:india|china)">${shown}</td>`), shown);
  }
});

test('the Quellen page credits every source and image used on the homepage', () => {
  const home = read('index.html');
  const sources = read('quellen/index.html');
  for (const [, url] of home.matchAll(/<li><a href="(https?:[^"]+)">/g)) assert.ok(sources.includes(`href="${url}"`), url);
  assert.match(sources, /Ramesh NG/);
  assert.match(sources, /YHBEST1/);
  assert.match(sources, /KI-Illustration/);
  assert.match(sources, /Natural Earth/);
  assert.match(sources, /href="\.\.\/index\.html"/);
});

test('German text uses Swiss spelling', () => {
  for (const page of pages) assert.doesNotMatch(read(page), /ß/, page);
});
