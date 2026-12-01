const paths = {
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  mouse: '<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M12 7v3"/>',
  history: '<path d="M4 11a8 8 0 1 1 2.5 6.4M4 5v6h6m2-3v4l3 2"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.5" ry="8.5"/><path d="M3.5 12h17"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 1 1 1-8.9 5.5 5.5 0 0 1 10.5 1.5A3.8 3.8 0 0 1 18 18Z"/>',
  book: '<path d="M12 6v14M3 5c4-1 7 0 9 2 2-2 5-3 9-2v13c-4-1-7 0-9 2-2-2-5-3-9-2Z"/>',
  factory: '<path d="M3.5 20v-8l5-3v4l5-3v4l3.5-2L18 4h2l1 16ZM8 17h1m3 0h1m3 0h1"/>',
  ship: '<path d="M5 14V8h14v6M9 8V4h6v4M3 15l9-4 9 4-2 4H5zM3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>',
  code: '<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-3-14-2 16"/>',
  network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9"/>',
  shop: '<path d="M4 10 6 4h12l2 6M4 10v2a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0v-2ZM5 14v6h14v-6m-9 6v-5h4v5"/>',
  bolt: '<path d="m13.5 3-8 11H11l-.5 7 8-11H13z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
};

export function icon(name) {
  return `<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

export function sourceInfo(topic, links) {
  return `<details class="source-info"><summary aria-label="Quellen – ${topic}" title="Quellen anzeigen">${icon('info')}</summary><ul>${links.map(([url, label]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul></details>`;
}
