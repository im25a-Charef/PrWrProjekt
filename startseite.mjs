import { icon, sourceInfo } from './icons.mjs';
import { earlyHistory, economicSources, exchangeStory, exportStory, portsStory, storyImage, storyInfo, wealth, wealthPlot } from './wirtschaft.mjs';

const emissions = 'https://ourworldindata.org/grapher/co-emissions-per-capita?country=IND~CHN&amp;time=1990..2024';
const energyIndia = 'https://www.iea.org/reports/india-energy-outlook-2021/energy-in-india-today';
const energyChina = 'https://www.iea.org/reports/coal-2024/executive-summary';

// Crop and trace the two original montages in their own pixel coordinates.
function imageLayer(country, kind, dimensions, viewBox, alignment, outline, label = '') {
  const id = `${country}-${kind}`;
  const [width, height] = dimensions;
  const accessibility = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="hero-${kind}" ${accessibility} viewBox="${viewBox}" preserveAspectRatio="${alignment} slice">
    <defs><clipPath id="${id}"><path d="${outline}"/></clipPath></defs>
    <image href="/${country}.jpg" width="${width}" height="${height}" clip-path="url(#${id})"/>
  </svg>`;
}

const indiaHero = `<div class="hero-image hero-india"><div class="hero-plate">
  ${imageLayer('indien', 'flag', [512, 512], '34 0 444 183', 'xMidYMid', 'M0 0H512V186H75L55 169H0Z')}
  ${imageLayer('indien', 'people', [512, 512], '0 157 512 355', 'xMinYMin', 'M0 179Q33 160 56 175Q70 181 75 191L112 183L121 209Q130 195 143 196Q165 192 178 206L184 226Q207 219 221 237L229 242Q246 223 263 225Q273 226 279 251Q298 244 317 250Q332 256 338 274Q362 266 380 285Q392 269 412 268L425 302Q451 287 470 314Q491 295 512 326V512H0Z', 'Indische Flagge und politische Persönlichkeiten in einer Fotomontage')}
</div></div>`;
const chinaHero = `<div class="hero-image hero-china"><div class="hero-plate">
  ${imageLayer('china', 'flag', [1086, 1448], '30 0 850 482', 'xMinYMin', 'M0 0H1086V440H884V482H0Z')}
  ${imageLayer('china', 'people', [1086, 1448], '0 422 1086 850', 'xMaxYMin', 'M0 1080L28 1041L41 1024Q17 1006 16 980L18 947L10 929L28 891Q32 841 45 820Q59 790 110 795Q133 757 178 763Q186 730 208 732Q220 727 238 745Q261 721 298 726Q325 702 365 706Q388 668 412 657Q429 648 452 668Q476 632 520 632Q567 594 639 597Q656 550 727 556L762 574Q797 527 872 545Q894 483 919 456Q954 433 998 445Q1049 444 1086 478V1448H0Z', 'Chinesische Flagge und politische Persönlichkeiten in einer Fotomontage')}
</div></div>`;

function lineDrawing(className, label, viewBox, paths) {
  const name = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="${className}" ${name} viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths.map(path => `<path pathLength="1" d="${path}"></path>`).join('')}</svg>`;
}

const rupee = lineDrawing('currency currency-india', '', '0 0 90 106', [
  'M12 20H78 M12 39H78', 'M23 20H37C69 20 69 57 39 57H20L68 94',
]);
const yuan = lineDrawing('currency currency-china', '', '0 0 90 106', [
  'M14 16L45 52L76 16 M45 52V94', 'M24 56H66 M24 71H66',
]);

const statisticNumber = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 0 });
const [startYear, startIndia, startChina] = wealth[0];
const [endYear, endIndia, endChina] = wealth.at(-1);

const bridgeWords = 'Wie wurden aus zwei Agrargesellschaften zwei so unterschiedliche Volkswirtschaften?'.split(' ');
const bridge = `<p class="story-statement">${bridgeWords.map((word, index) =>
  `<span style="--word:${index / bridgeWords.length}">${word}</span>`).join(' ')}</p>`;

function count(value) {
  const finalValue = statisticNumber.format(value);
  return `<span class="sr-only">${finalValue}</span><span class="count-up" data-count="${value}" aria-hidden="true">${finalValue}</span>`;
}

function countryFinance(name, direction, value) {
  return `<article class="finance-side ${direction}">
    <h3>${name}</h3><p class="finance-number">${count(value)}</p><p>US-Dollar pro Kopf, ${endYear}</p>
  </article>`;
}

export function home(comparison) {
  return `<main id="inhalt" class="frontpage">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-layout">
      ${indiaHero}
      ${chinaHero}
      <div class="hero-copy">
        <h1 id="hero-title">Indien <span>vs.</span> China</h1>
        <p>Zwei Wirtschaftswege seit 1990</p>
      </div>
      <div class="hero-scroll" aria-hidden="true">${icon('mouse')}</div>
    </div>
  </section>

  <div class="story-bridge">${bridge}
    <p class="story-hook">Luca, 17, besucht die Informatikmittelschule (IMS) an der Kantonsschule Hottingen in Zürich. Nach der Schule kauft Riccardos Bruder ein T-Shirt. Abends bestellt er etwas im Internet. An diesen zwei Einkäufen lässt sich verfolgen, wie Chinas Fabriken und Indiens IT-Firmen mit seinem Alltag verbunden sein können. Luca und seine Einkäufe sind erfunden.</p>
  </div>

  <section id="startlage" class="story-section startlage" aria-labelledby="startlage-title">
    <header class="story-heading">${icon('history')}<span class="story-period">1947–1991</span><h2 id="startlage-title">Zwei Neuanfänge</h2><p>Landwirtschaft prägt beide Gesellschaften. Wie sie ihre Wirtschaft öffnen, entscheidet sich zu unterschiedlichen Zeiten.</p></header>
    ${earlyHistory}
    <div class="baseline-box story-card" data-reveal>
      <div class="baseline-copy"><h3>1990 liegen beide noch nahe beieinander</h3><p>Ein Jahr später gerät Indien in eine Zahlungsbilanzkrise. Das Land hat kaum noch Devisen, um Importe zu bezahlen. Premierminister Narasimha Rao und Finanzminister Manmohan Singh lockern Industrielizenzen, senken Handelshürden und öffnen mehr Branchen für Investitionen.</p></div>
      <table class="baseline-table">
        <caption>BIP pro Kopf in laufenden US-Dollar, ${startYear}</caption>
        <thead><tr><th scope="col">Indien</th><th scope="col">China</th></tr></thead>
        <tbody><tr><td>${count(startIndia)}</td><td>${count(startChina)}</td></tr></tbody>
      </table>
      ${sourceInfo('Ausgangslage 1990 und Reformen', [[economicSources.gdpIndia, 'WDI · Indien'], [economicSources.gdpChina, 'WDI · China'], [economicSources.indiaReforms, 'Weltbank · Indiens Reformen']])}
    </div>
  </section>

  ${exchangeStory}
  ${exportStory}
  ${portsStory}

  <section id="finanzen" class="story-section finances" aria-labelledby="finanzen-title">
    <header class="story-heading">${icon('factory')}<h2 id="finanzen-title">Wie gross der Abstand wurde</h2><p>Im Jahr 2025 liegt Chinas nominales BIP pro Kopf gut fünfmal so hoch wie Indiens.</p></header>
    <div class="history-content wealth-context">
      <div class="history-text"><p><strong>2008</strong> bremst die Weltfinanzkrise die Nachfrage nach chinesischen Exporten. Peking kündigt ein Konjunkturpaket von vier Billionen Yuan an. Viel davon fliesst in Infrastruktur, Verkehr und Energie.</p>
      <p><strong>2014</strong> startet Indien «Make in India», um mehr Industriebetriebe und Investitionen anzuziehen. Das Land versucht damit, neben seinem Dienstleistungssektor auch die Produktion auszubauen.</p></div>
      ${sourceInfo('Konjunktur und Industriepolitik', [[economicSources.chinaStimulus, 'Weltbank · Chinas Konjunkturprogramm'], [economicSources.makeInIndia, 'Indische Regierung · Make in India']])}
    </div>
    <div class="finance-board wealth-board" data-reveal>
      ${rupee}
      ${countryFinance('Indien', 'glide-right', endIndia)}
      <div class="finance-center glide-up">${wealthPlot}</div>
      ${countryFinance('China', 'glide-left', endChina)}
      ${yuan}
    </div>
    <div class="history-content history-after-map">
      <p class="history-note">Das BIP pro Kopf teilt die Wirtschaftsleistung durch die Einwohnerzahl. Die Darstellung in laufenden US-Dollar hängt auch von Preisen und Wechselkursen ab. Sie misst weder den Lohn einzelner Menschen noch ihre Kaufkraft vor Ort.</p>
    </div>
  </section>

  <section id="energie" class="story-section energy" aria-labelledby="energie-title">
    <header class="story-heading">${icon('bolt')}<h2 id="energie-title">Kohle als Motor des Wachstums</h2><p>Fabriken, Verkehr und wachsende Städte brauchen Strom, Wärme und Treibstoffe.</p></header>
    <div class="energy-scene">${storyImage('kohle-und-solar', 720, 'Solarmodule vor einem Kohlekraftwerk im Abendlicht', 'KI-Illustration · Kohlekraft und Solarenergie nebeneinander')}</div>
    <div class="energy-pair" data-spread>
      <article class="story-card"><h3>Indien</h3><p>Kohle unterstützte den Ausbau von Industrie und Stromerzeugung. Mehr Fahrzeuge erhöhten auch die Nachfrage nach Erdöl.</p>${sourceInfo('Indiens Energiesektor', [[energyIndia, 'IEA · India Energy Outlook']])}</article>
      <article class="story-card"><h3>China</h3><p>Kohlekraftwerke decken einen grossen Teil des Strombedarfs. Gleichzeitig baut China Wind- und Solarenergie aus.</p>${sourceInfo('Chinas Energiesektor', [[energyChina, 'IEA · Coal 2024']])}</article>
    </div>
  </section>

  <section id="schweizer-alltag" class="story-section swiss-story" aria-labelledby="schweizer-alltag-title">
    <header class="story-heading">${icon('shop')}<h2 id="schweizer-alltag-title">Zurück in Zürich</h2><p>Wer verdient an den beiden Einkäufen von Riccardos Bruder?</p></header>
    <div class="swiss-pair" data-spread>
      <article class="story-card"><h3>Im Kleiderladen</h3><p>Luca kauft ein T-Shirt mit dem Etikett «Made in China». Der Schweizer Laden nimmt den Kaufpreis ein. Einen Teil davon braucht er für Einkauf, Personal und Miete. Die Fabrik in China verdient am Verkauf an den Händler oder Importeur. Vom Auftrag leben auch Beschäftigte und Zulieferer.</p></article>
      <article class="story-card"><h3>Im Onlineshop</h3><p>Am Abend bestellt Luca Kopfhörer bei einem Schweizer Shop. In diesem Beispiel hat der Shop den Betrieb seines Bestellsystems an ein IT-Team in Bengaluru ausgelagert. Luca bezahlt den Shop für die Kopfhörer. Der Shop bezahlt das indische Unternehmen separat für seine Arbeit. Wo die Kopfhörer hergestellt wurden, ist eine andere Frage.</p></article>
    </div>
    <p class="swiss-takeaway">Am T-Shirt sieht Luca das Herstellungsland auf dem Etikett. Beim Onlineshop bleibt die Arbeit in Bengaluru für ihn unsichtbar. In beiden Fällen entsteht Wert in mehreren Ländern.</p>
    ${sourceInfo('Schweizer Alltagsbeispiel', [['https://www.zh.ch/de/bildung/schulen/maturitaetsschule/informatikmittelschule.html', 'Kanton Zürich · Informatikmittelschule'], [economicSources.bengaluru, 'STPI · Softwareexporte aus Bengaluru'], [economicSources.shenzhen, 'Weltbank · Exportindustrie in Shenzhen']])}
  </section>

  <section id="emissionen" class="story-section emission-story" aria-labelledby="emissionen-title">
    <header class="story-heading">${icon('cloud')}<h2 id="emissionen-title">Vom Wachstum zum CO₂-Ausstoss</h2><p>Wenn die Fabrik für Lucas T-Shirt Kohle verbrennt, entsteht das CO₂ am Produktionsort. In Indien und China stiegen die jährlichen Emissionen zwischen 1990 und 2024.</p></header>
    ${comparison}
  </section>

  <section id="fazit" class="story-section conclusion" aria-labelledby="fazit-title">
    <header class="story-heading">${icon('layers')}<h2 id="fazit-title">Was der Vergleich zeigt</h2></header>
    <p>Chinas Exportindustrie beruhte auf einem Zusammenspiel aus früher Öffnung, ausländischem Kapital, Zulieferern und Transportwegen. In Indien trugen nach der Öffnung vor allem Dienstleistungen zum Wachstum bei. Ein Wechselkurs beeinflusst die Preise im Ausland. Ob Firmen grosse Mengen liefern können, hängt auch von Fabriken, Zulieferern und Transportwegen ab.</p>
    <p>Der Energiebedarf stieg mit der Wirtschaftsleistung. Chinas CO₂-Ausstoss lag 2024 insgesamt und pro Person über Indiens. Die gezeigten Werte erfassen, wo das CO₂ ausgestossen wurde. So zählt das CO₂ eines Produkts aus einer chinesischen Fabrik auch dann zu China, wenn das Produkt im Ausland gekauft wird.</p>
    ${sourceInfo('Fazit', [[economicSources.indiaServices, 'Federal Reserve · India and the Global Economy'], [emissions, 'Global Carbon Budget via Our World in Data']])}
  </section>

  <section id="quellen" class="story-section conclusion" aria-labelledby="quellen-title">
    <header class="story-heading">${icon('book')}<h2 id="quellen-title">Quellen und Bildnachweise</h2></header>
    <p>Die Erzählung basiert auf den Projektunterlagen «Zwei Wirtschaftswege seit 1990», «China vs. Indien» und dem zugehörigen Diagramm-PDF. Die Webgrafiken verwenden die direkt verlinkten Datenreihen. Die Angaben sind gerundet.</p>
    ${sourceInfo('Quellenübersicht', [[economicSources.indiaTrade, 'Weltbank · Indiens Wirtschaftsstruktur und Handel'], [economicSources.exchange, 'Federal Reserve · Yuan je US-Dollar'], [economicSources.portData, 'UNCTAD/Weltbank · Containerumschlag'], [emissions, 'Global Carbon Budget · CO₂ pro Person'], [energyIndia, 'IEA · India Energy Outlook 2021'], [energyChina, 'IEA · Coal 2024']])}
    <p>Das Projektteam stellte die beiden Fotomontagen für den Einstieg zur Verfügung. Die weiteren Bildnachweise stehen bei den Fotos. Die Textilfabrik und die Energieszene sind KI-Illustrationen. Die Weltkarte verwendet Daten von Natural Earth und dient der Orientierung.</p>
  </section>
  ${storyInfo}
</main>`;
}
