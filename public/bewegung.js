const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const hero = document.querySelector('.hero');
const stage = hero?.querySelector('.hero-layout');
const statement = document.querySelector('.story-statement');
const cardGroups = document.querySelectorAll('[data-spread]');
// Zählwerte behalten die Nachkommastellen aus data-count, z. B. "27.6" oder "12.40".
const formats = [0, 1, 2, 3].map(digits => new Intl.NumberFormat('de-CH', { minimumFractionDigits: digits, maximumFractionDigits: digits }));
const showCount = (counter, share) => {
  const digits = (counter.dataset.count.split('.')[1] ?? '').length;
  counter.textContent = formats[digits].format(Number(counter.dataset.count) * share);
};
const clamp = value => Math.min(1, Math.max(0, value));

const comparison = document.querySelector('#co2-vergleich');
if (comparison) {
  const form = comparison.querySelector('.metric-form');
  const select = form.elements.kennzahl;
  const requested = () => new URLSearchParams(window.location.search).get('kennzahl') === 'pro-kopf' ? 'pro-kopf' : 'gesamt';

  function showMetric(metric = requested()) {
    select.value = metric;
    comparison.querySelector('#co2-vergleich-titel').textContent = select.selectedOptions[0].textContent;
    for (const part of comparison.querySelectorAll('[data-kennzahl]')) {
      part.hidden = part.dataset.kennzahl !== metric;
    }
  }

  showMetric();
  window.addEventListener('pageshow', () => showMetric());
  // Ohne JS lädt das Formular die Seite neu, mit JS wechselt die Auswahl direkt.
  select.addEventListener('change', () => {
    showMetric(select.value);
    const url = new URL(window.location.href);
    url.searchParams.set('kennzahl', select.value);
    history.replaceState(null, '', url);
  });
  form.hidden = false;
}

// Langsameres Mausrad, damit Hero und Kartenbewegungen über mehr Rastschritte laufen.
// Dialog, Tabellen-Scrollboxen und Formularfelder scrollen weiter normal.
window.addEventListener('wheel', event => {
  if (!motion.matches || !event.cancelable || event.ctrlKey || event.shiftKey ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY) || event.target.closest?.('dialog[open], .table-scroll, select, textarea')) return;

  const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
    : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1;
  event.preventDefault();
  window.scrollBy({ top: event.deltaY * unit * 0.65, behavior: 'instant' });
}, { passive: false });

if (stage) {
  let scheduled = false;
  const enteredFromTop = new WeakMap();

  function scrollReveal(element, start, distance) {
    const { top, bottom } = element.getBoundingClientRect();
    const height = window.innerHeight;
    if (bottom <= 0 || top >= height) {
      enteredFromTop.set(element, bottom <= 0);
      return 0;
    }
    const fromTop = enteredFromTop.get(element) ?? top < 0;
    enteredFromTop.set(element, fromTop);
    return clamp((fromTop ? bottom : height * start - top) / (height * distance));
  }

  function updateHero() {
    scheduled = false;
    const distance = Math.max(1, hero.clientHeight - stage.clientHeight);
    const progress = clamp(-hero.getBoundingClientRect().top / distance);
    const title = motion.matches
      ? clamp((progress - .05) / .23) * (1 - clamp((progress - .62) / .31))
      : Number(progress > .05 && progress < .86);
    stage.style.setProperty('--hero-depth', progress);
    stage.style.setProperty('--title-visibility', title);
    stage.style.setProperty('--artwork-visibility', motion.matches ? 1 - clamp((progress - .45) / .51) : Number(progress < .92));
    stage.style.setProperty('--scroll-hint', progress < .06 ? 1 : 0);
    if (statement) {
      statement.style.setProperty('--reading-progress', scrollReveal(statement, .9, .56));
    }
    for (const group of cardGroups) {
      group.style.setProperty('--card-spread', scrollReveal(group, .86, .63));
    }
  }

  function scheduleHero() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateHero);
  }

  window.addEventListener('scroll', scheduleHero, { passive: true });
  window.addEventListener('resize', scheduleHero);
  motion.addEventListener('change', scheduleHero);
  updateHero();
}

const storyInfo = document.querySelector('#story-info');
const compactMap = window.matchMedia('(max-width: 43rem), (hover: none)');
let opener;

function openInfo(trigger) {
  opener = trigger;
  storyInfo.querySelector('h2').textContent = trigger.dataset.infoTitle;
  storyInfo.querySelector('p').textContent = trigger.dataset.infoText;
  storyInfo.showModal();
}

if (storyInfo) {
  for (const trigger of document.querySelectorAll('[data-info-title]:not([data-map-place])')) {
    trigger.addEventListener('click', () => openInfo(trigger));
  }
  storyInfo.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}

// Jede Karte hat ihre eigene Auswahl. Die Weltkarte öffnet am Desktop den Dialog,
// die Länderkarten zeigen die Auswahl immer unter der Karte.
for (const map of document.querySelectorAll('.world-map-graphic')) {
  const details = map.closest('figure').querySelector('.map-selection > div');
  const usesDialog = Boolean(storyInfo) && !map.classList.contains('locator-graphic');
  const opensDialog = event => usesDialog && !compactMap.matches && event.pointerType !== 'touch';
  let selected;

  function select(place) {
    selected?.removeAttribute('data-selected');
    selected = selected === place ? undefined : place;
    details.hidden = !selected;
    if (!selected) return;
    selected.setAttribute('data-selected', '');
    details.querySelector('h4').textContent = selected.dataset.infoTitle;
    details.querySelector('p').textContent = selected.dataset.infoText;
  }

  for (const place of map.querySelectorAll('[data-map-place]')) {
    place.addEventListener('click', event => {
      if (opensDialog(event)) openInfo(place);
      else select(place);
    });
    place.addEventListener('pointerenter', event => {
      if (!compactMap.matches && event.pointerType !== 'touch') place.setAttribute('data-hovered', '');
    });
    place.addEventListener('pointerleave', () => place.removeAttribute('data-hovered'));
    place.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (opensDialog(event)) openInfo(place);
      else select(place);
    });
  }
  map.addEventListener('click', event => {
    if (selected && !event.target.closest('[data-map-place]')) select();
  });
}

for (const plot of document.querySelectorAll('.plot-area')) {
  const rows = JSON.parse(plot.dataset.positions);
  const series = JSON.parse(plot.dataset.series);
  const digits = Number(plot.dataset.digits);
  const format = new Intl.NumberFormat('de-CH', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const svg = plot.querySelector('svg');
  const cursor = plot.querySelector('.plot-cursor');
  const guide = cursor.querySelector('line');
  const points = cursor.querySelectorAll('circle');
  const input = plot.querySelector('.plot-index');
  const tooltip = plot.querySelector('.plot-tooltip');
  const yearText = document.createElement('strong');
  const valuesText = series.map(() => document.createElement('span'));
  tooltip.append(yearText, ...valuesText);

  function showPoint(index, visible = true) {
    const [year, x, ...values] = rows[index];
    const labels = values.map(([, value], i) => `${series[i][0]} ${format.format(value)}`);
    input.value = index;
    input.setAttribute('aria-valuetext', `${year}. ${labels.join('. ')}`);
    yearText.textContent = year;
    labels.forEach((label, i) => { valuesText[i].textContent = label; });
    guide.setAttribute('x1', x);
    guide.setAttribute('x2', x);
    points.forEach((point, i) => {
      point.setAttribute('cx', x);
      point.setAttribute('cy', values[i][0]);
    });
    plot.style.setProperty('--plot-x', `${100 * x / svg.viewBox.baseVal.width}%`);
    tooltip.hidden = !visible;
    cursor.toggleAttribute('hidden', !visible);
  }

  function nearestPoint(event) {
    const rect = svg.getBoundingClientRect();
    const x = (event.clientX - rect.left) * svg.viewBox.baseVal.width / rect.width;
    const index = rows.findIndex((row, i) => i === rows.length - 1 || x <= (row[1] + rows[i + 1][1]) / 2);
    showPoint(index);
  }

  function hidePoint() {
    tooltip.hidden = true;
    cursor.setAttribute('hidden', '');
  }

  input.hidden = false;
  showPoint(0, false);
  input.addEventListener('focus', () => showPoint(Number(input.value)));
  input.addEventListener('input', () => showPoint(Number(input.value)));
  input.addEventListener('blur', hidePoint);
  plot.addEventListener('pointermove', nearestPoint);
  plot.addEventListener('pointerdown', event => {
    // Sonst verschiebt der Tipp den Fokus vom Regler weg und blendet den Wert gleich wieder aus.
    event.preventDefault();
    nearestPoint(event);
    input.focus({ preventScroll: true });
  });
  plot.addEventListener('mousedown', event => event.preventDefault());
  plot.addEventListener('pointerleave', () => {
    if (document.activeElement !== input) hidePoint();
  });
  plot.addEventListener('pointercancel', hidePoint);
}

if ('IntersectionObserver' in window) {
  const sections = document.querySelectorAll('[data-reveal]');
  const countFrames = new WeakMap();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio === 0) reset(entry.target);
      else if (entry.intersectionRatio >= .18) reveal(entry.target);
    }
  }, { threshold: [0, .18] });

  function reveal(element) {
    if (element.classList.contains('is-visible')) return;
    element.classList.add('is-visible');
    const counters = element.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const started = performance.now();

    function countFrame(now) {
      const progress = clamp((now - started) / 1350);
      const eased = 1 - (1 - progress) ** 2.3;
      for (const counter of counters) showCount(counter, eased);
      if (progress < 1) countFrames.set(element, requestAnimationFrame(countFrame));
      else countFrames.delete(element);
    }

    countFrame(started);
  }

  function reset(element) {
    element.classList.remove('is-visible');
    cancelAnimationFrame(countFrames.get(element));
    countFrames.delete(element);
    for (const counter of element.querySelectorAll('[data-count]')) showCount(counter, motion.matches ? 0 : 1);
  }

  function updateMotion() {
    observer.disconnect();
    for (const section of sections) {
      section.classList.toggle('can-reveal', motion.matches);
      reset(section);
      if (motion.matches) observer.observe(section);
    }
  }

  for (const section of sections) {
    section.addEventListener('focusin', () => {
      if (motion.matches) reveal(section);
    });
  }
  motion.addEventListener('change', updateMotion);
  updateMotion();
}

// "Wo bin ich?": Navigation links, aus den data-nav-label-Abschnitten gebaut. Ohne JS fehlt sie nur.
const spyTargets = [...document.querySelectorAll('[data-nav-label]')];
if (spyTargets.length) {
  const footer = document.querySelector('.site-footer');
  const nav = document.createElement('nav');
  const list = document.createElement('ol');
  const make = (tag, className, text) => Object.assign(document.createElement(tag), className ? { className } : {}, text ? { textContent: text } : {});
  const groups = new Map();
  const items = [];

  // Kapitel werden zu Gruppen mit kleinem Titel, ihre Unterkapitel zu Einträgen.
  for (const target of spyTargets) {
    if (target.classList.contains('chapter')) {
      const group = make('li', 'spy-group');
      const label = make('span', 'spy-group-label', target.dataset.navLabel);
      label.setAttribute('aria-hidden', 'true');
      group.dataset.chapter = target.id;
      group.append(label, make('ol'));
      list.append(group);
      groups.set(target, group.lastChild);
      continue;
    }
    const chapter = target.closest('.chapter');
    const li = make('li', 'spy-item');
    const link = make('a');
    link.href = `#${target.id}`;
    if (chapter) link.append(make('span', 'spy-chapter', chapter.dataset.navLabel), ' ');
    link.append(make('span', '', target.dataset.navLabel));
    li.append(link);
    (groups.get(chapter) ?? list).append(li);
    items.push({ target, li, link });
  }
  // Ein Kapitel zeigt bis zu seinem ersten Unterkapitel auf dieses.
  const marks = spyTargets.map(target => [target, items.findIndex(item => target.contains(item.target))]);
  let current = -1;
  let spyScheduled = false;

  nav.className = 'scrollspy';
  nav.setAttribute('aria-label', 'Kapitel');
  nav.append(list);
  // Nach dem Link «Zum Inhalt», damit dieser der erste Tab-Halt bleibt.
  (document.querySelector('.skip-link') ?? document.body.firstChild).after(nav);

  function updateSpy() {
    spyScheduled = false;
    const line = window.innerHeight * .4;
    let index = -1;
    for (const [target, i] of marks) if (target.getBoundingClientRect().top <= line) index = i;
    nav.classList.toggle('is-on', index >= 0 && !(footer && footer.getBoundingClientRect().top < window.innerHeight));
    if (index < 0 || index === current) return;
    if (current >= 0) {
      items[current].link.removeAttribute('aria-current');
      items[current].li.classList.remove('is-current');
    }
    current = index;
    items[index].link.setAttribute('aria-current', 'location');
    items[index].li.classList.add('is-current');
  }

  function scheduleSpy() {
    if (spyScheduled) return;
    spyScheduled = true;
    requestAnimationFrame(updateSpy);
  }

  // Schmal: die Marke erscheint nur beim Scrollen und ist nicht per Tab erreichbar.
  const narrow = window.matchMedia('(max-width: 68.74rem)');
  let idleTimer;
  function updateNarrow() {
    nav.inert = narrow.matches;
    nav.classList.toggle('is-idle', narrow.matches);
  }
  function wake() {
    if (!narrow.matches) return;
    nav.classList.remove('is-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => nav.classList.add('is-idle'), 1200);
  }

  window.addEventListener('scroll', () => { scheduleSpy(); wake(); }, { passive: true });
  window.addEventListener('resize', scheduleSpy);
  narrow.addEventListener('change', updateNarrow);
  updateNarrow();
  updateSpy();
}
