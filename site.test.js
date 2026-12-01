const assert = require('node:assert/strict');
const { readFileSync, statSync } = require('node:fs');
const { test } = require('node:test');
const { pathToFileURL } = require('node:url');

const root = pathToFileURL(__dirname + '/');
const pages = [
  'index.html',
  'industrialisierung/index.html',
  'energie/index.html',
  'emissionen/index.html',
  'fazit/index.html',
  'quellen/index.html',
];

test('the static pages and their assets are available from relative paths', () => {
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

test('the homepage preserves its sections and interactive markup', () => {
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const sections = ['startlage', 'wechselkurs', 'export', 'lage', 'finanzen', 'energie',
    'schweizer-alltag', 'emissionen', 'fazit', 'quellen'];
  assert.match(html, new RegExp(sections.map(id => `id="${id}"`).join('[\\s\\S]*')));
  assert.match(html, /data-count="13862"/);
  assert.match(html, /fred\.stlouisfed\.org\/data\/AEXCHUS/);
  assert.equal((html.match(/class="hero-flag"/g) ?? []).length, 2);
  assert.equal((html.match(/class="hero-people"/g) ?? []).length, 2);
  assert.equal((html.match(/class="plot-index" type="range"/g) ?? []).length, 2);
  assert.equal((html.match(/data-map-place="\w+" role="button" tabindex="0"/g) ?? []).length, 6);
  assert.equal((html.match(/<button type="button" class="flow-icon"/g) ?? []).length, 6);
  assert.match(html, /<dialog class="story-info" id="story-info"/);
});

test('both emissions views include their own units, sources and values', () => {
  for (const page of ['index.html', 'emissionen/index.html']) {
    const html = readFileSync(new URL(page, root), 'utf8');
    assert.match(html, /<script src="(?:\.\.\/)?public\/bewegung\.js" defer><\/script>/, page);
    assert.match(html, /<form action="#vergleich" method="get" class="metric-form" hidden>/, page);
    assert.match(html, /<details data-kennzahl="gesamt"[^>]*>[\s\S]*?grapher\/annual-co2-emissions-per-country/, page);
    assert.match(html, /<details data-kennzahl="pro-kopf" hidden[^>]*>[\s\S]*?grapher\/co-emissions-per-capita/, page);
    assert.match(html, /<div data-kennzahl="gesamt">[\s\S]*?Milliarden Tonnen[\s\S]*?2024<\/th><td>3\.18<\/td><td>12\.40/, page);
    assert.match(html, /<div data-kennzahl="pro-kopf" hidden>[\s\S]*?Tonnen pro Person[\s\S]*?2024<\/th><td>2\.19<\/td><td>8\.74/, page);
  }
});
