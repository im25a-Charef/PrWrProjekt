import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { chapters, comparison, home } from './site.mjs';

const assets = new Map([
  ['/style.css', 'text/css; charset=utf-8'],
  ['/bewegung.js', 'text/javascript; charset=utf-8'],
  ['/indien.jpg', 'image/jpeg'],
  ['/china.jpg', 'image/jpeg'],
  ['/textilfabrik.webp', 'image/webp'],
  ['/bengaluru.webp', 'image/webp'],
  ['/yangshan.webp', 'image/webp'],
  ['/kohle-und-solar.webp', 'image/webp'],
  ['/weltkarte.svg', 'image/svg+xml'],
].map(([path, type]) => [path, { type, body: readFileSync(new URL(`./public${path}`, import.meta.url)) }]));

function layout(title, active, content) {
  return `<!doctype html>
<html lang="de-CH">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Von der wirtschaftlichen Öffnung bis zu Exporten, Häfen und CO₂. Zwei Wirtschaftswege seit 1990 im Vergleich.">
  <title>${title}</title>
  <link rel="stylesheet" href="/style.css">
  ${active === '/' ? '<link rel="preload" as="image" href="/indien.jpg" fetchpriority="high"><link rel="preload" as="image" href="/china.jpg" fetchpriority="high">' : ''}
</head>
<body>
  ${content}
  <footer class="site-footer wrap">
    <p>Facharbeit Informatik &amp; Wirtschaft</p>
  </footer>
  ${active === '/' || active === '/emissionen' ? '<script type="module" src="/bewegung.js"></script>' : ''}
</body>
</html>`;
}

export function createSiteServer() {
  return createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    const { pathname, searchParams } = new URL(`http://localhost${req.url}`);
    const asset = assets.get(pathname);
    if (asset) {
      res.writeHead(200, {
        'Content-Type': asset.type,
        'Content-Length': asset.body.length,
        'Cache-Control': 'public, max-age=3600',
      });
      res.end(req.method === 'HEAD' ? undefined : asset.body);
      return;
    }

    const chapter = chapters.get(pathname);
    let title = 'Indien vs. China';
    let content;
    let status = 200;
    if (chapter) {
      title = `${chapter.label} | ${title}`;
      content = `<main id="inhalt" class="wrap chapter">
        <header class="chapter-heading">
          <p class="eyebrow">${chapter.label}</p>
          <h1>${chapter.title}</h1>
          <p class="lead">${chapter.intro}</p>
        </header>
        ${chapter.body}${pathname === '/emissionen' ? comparison(searchParams.get('kennzahl')) : ''}
      </main>`;
    } else if (pathname === '/') {
      content = home(comparison(searchParams.get('kennzahl'), '/'));
    } else {
      status = 404;
      title = 'Seite nicht gefunden | Indien vs. China';
      content = '<main id="inhalt" class="wrap chapter"><h1>Seite nicht gefunden</h1></main>';
    }

    res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(req.method === 'HEAD' ? undefined : layout(title, pathname, content));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 4173);
  createSiteServer().listen(port, host, () => console.log(`Indien vs. China · http://${host}:${port}`));
}
