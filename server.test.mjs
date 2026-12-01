import assert from 'node:assert/strict';
import { test } from 'node:test';
import { once } from 'node:events';
import { createSiteServer } from './server.mjs';

test('serves the homepage, chapters, assets and both emissions views', async () => {
  const server = createSiteServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const path of ['/', '/industrialisierung', '/energie', '/emissionen', '/fazit', '/quellen']) {
      const response = await fetch(origin + path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert.match(html, /<h1[\s>]/, path);
      assert.doesNotMatch(html, /<a\b[^>]*href="(?:\/|#)/, path);
      if (path === '/') {
        assert.match(html, /id="startlage"[\s\S]*id="wechselkurs"[\s\S]*id="export"[\s\S]*id="lage"[\s\S]*id="finanzen"[\s\S]*id="energie"[\s\S]*id="schweizer-alltag"[\s\S]*id="emissionen"[\s\S]*id="fazit"[\s\S]*id="quellen"/);
        assert.match(html, /src="\/bewegung\.js"/);
        assert.match(html, /data-count="13862"/);
        assert.match(html, /fred\.stlouisfed\.org\/data\/AEXCHUS/);
        assert.match(html, /299\.7/);
        assert.equal((html.match(/class="hero-flag"/g) ?? []).length, 2);
        assert.equal((html.match(/class="hero-people"/g) ?? []).length, 2);
        assert.match(html, /<form action="\/#vergleich"/);
        assert.match(html, /<a href="https:\/\/www\.iea\.org/);
        assert.doesNotMatch(html, /Tabellenwerte/);
        assert.equal((html.match(/class="plot-index" type="range"/g) ?? []).length, 2);
        assert.equal((html.match(/class="history-bars story-card" data-reveal/g) ?? []).length, 2);
        assert.equal((html.match(/data-map-place="\w+" role="button" tabindex="0"/g) ?? []).length, 6);
        assert.equal((html.match(/class="map-leader"/g) ?? []).length, 4);
        assert.doesNotMatch(html, /class="map-places"/);
        assert.equal((html.match(/<button type="button" class="flow-icon"/g) ?? []).length, 6);
        assert.match(html, /<dialog class="story-info" id="story-info"/);
        assert.match(html, /<details class="source-info"><summary aria-label="Quellen – Indien 1947"/);
      }
    }

    for (const [path, type] of [
      ['/indien.jpg', 'image/jpeg'], ['/china.jpg', 'image/jpeg'], ['/style.css', 'text/css'], ['/bewegung.js', 'text/javascript'],
      ['/textilfabrik.webp', 'image/webp'], ['/bengaluru.webp', 'image/webp'], ['/yangshan.webp', 'image/webp'],
      ['/kohle-und-solar.webp', 'image/webp'], ['/weltkarte.svg', 'image/svg+xml'],
    ]) {
      const response = await fetch(origin + path, { method: 'HEAD' });
      assert.equal(response.status, 200, path);
      assert.ok(response.headers.get('content-type').startsWith(type), path);
      assert.ok(Number(response.headers.get('content-length')) > 0, path);
    }

    const emissions = await Promise.all(['gesamt', 'pro-kopf', 'unbekannt'].map(async (metric) => {
      const response = await fetch(`${origin}/emissionen?kennzahl=${metric}`);
      return response.text();
    }));
    assert.match(emissions[0], /Milliarden Tonnen/);
    assert.match(emissions[0], /2024<\/th><td>3\.18<\/td><td>12\.40/);
    assert.match(emissions[1], /Tonnen pro Person/);
    assert.match(emissions[1], /2024<\/th><td>2\.19<\/td><td>8\.74/);
    assert.match(emissions[1], /grapher\/co-emissions-per-capita/);
    assert.equal(emissions[2], emissions[0]);
    const scrollStory = await fetch(`${origin}/?kennzahl=pro-kopf`);
    assert.match(await scrollStory.text(), /2024<\/th><td>2\.19<\/td><td>8\.74/);
    const missing = await fetch(`${origin}/unbekannt`);
    assert.equal(missing.status, 404);
    await missing.text();
  } finally {
    server.close();
  }
});
