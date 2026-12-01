const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const hero = document.querySelector('.hero');
const stage = hero?.querySelector('.hero-layout');
const statement = document.querySelector('.story-statement');
const cardGroups = document.querySelectorAll('[data-spread]');
const number = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 0 });
const clamp = value => Math.min(1, Math.max(0, value));

const comparison = document.querySelector('#vergleich');
if (comparison) {
  const form = comparison.querySelector('.metric-form');
  const select = form.elements.kennzahl;
  const requestedMetric = new URLSearchParams(window.location.search).get('kennzahl');
  const metric = requestedMetric === 'pro-kopf' ? 'pro-kopf' : 'gesamt';

  function showMetric() {
    select.value = metric;
    comparison.querySelector('h2').textContent = select.selectedOptions[0].textContent;
    for (const part of comparison.querySelectorAll('[data-kennzahl]')) {
      part.hidden = part.dataset.kennzahl !== metric;
    }
  }

  showMetric();
  window.addEventListener('pageshow', showMetric);
  form.hidden = false;
}

window.addEventListener('wheel', event => {
  if (!motion.matches || !event.cancelable || event.ctrlKey || event.shiftKey ||
      Math.abs(event.deltaX) >= Math.abs(event.deltaY) || event.target.closest?.('select, textarea')) return;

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
if (storyInfo) {
  const heading = storyInfo.querySelector('h2');
  const description = storyInfo.querySelector('p');
  const map = document.querySelector('.world-map-graphic');
  const mapDetails = document.querySelector('.map-selection > div');
  const compactMap = window.matchMedia('(max-width: 43rem), (hover: none)');
  let opener;
  let selectedPlace;

  function openInfo(trigger) {
    opener = trigger;
    heading.textContent = trigger.dataset.infoTitle;
    description.textContent = trigger.dataset.infoText;
    storyInfo.showModal();
  }

  function selectOnMap(place) {
    selectedPlace?.removeAttribute('data-selected');
    selectedPlace = selectedPlace === place ? undefined : place;
    mapDetails.hidden = !selectedPlace;
    if (!selectedPlace) return;

    selectedPlace.setAttribute('data-selected', '');
    mapDetails.querySelector('h3').textContent = selectedPlace.dataset.infoTitle;
    mapDetails.querySelector('p').textContent = selectedPlace.dataset.infoText;
  }

  for (const trigger of document.querySelectorAll('[data-info-title]')) {
    trigger.addEventListener('click', event => {
      if (trigger.hasAttribute('data-map-place') && (compactMap.matches || event.pointerType === 'touch')) {
        selectOnMap(trigger);
      } else {
        openInfo(trigger);
      }
    });
    if (trigger instanceof SVGElement) {
      trigger.addEventListener('pointerenter', event => {
        if (!compactMap.matches && event.pointerType !== 'touch') trigger.setAttribute('data-hovered', '');
      });
      trigger.addEventListener('pointerleave', () => trigger.removeAttribute('data-hovered'));
      trigger.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (compactMap.matches) selectOnMap(trigger);
        else openInfo(trigger);
      });
    }
  }
  map?.addEventListener('click', event => {
    if (selectedPlace && !event.target.closest('[data-map-place]')) selectOnMap();
  });
  storyInfo.addEventListener('close', () => opener?.focus({ preventScroll: true }));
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
    nearestPoint(event);
    input.focus({ preventScroll: true });
  });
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
      for (const counter of counters) {
        counter.textContent = number.format(Number(counter.dataset.count) * eased);
      }
      if (progress < 1) countFrames.set(element, requestAnimationFrame(countFrame));
      else countFrames.delete(element);
    }

    countFrame(started);
  }

  function reset(element) {
    element.classList.remove('is-visible');
    cancelAnimationFrame(countFrames.get(element));
    countFrames.delete(element);
    for (const counter of element.querySelectorAll('[data-count]')) {
      counter.textContent = number.format(motion.matches ? 0 : Number(counter.dataset.count));
    }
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
