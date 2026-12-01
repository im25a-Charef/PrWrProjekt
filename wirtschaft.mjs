import { readFileSync } from 'node:fs';
import { icon, sourceInfo } from './icons.mjs';

export const economicSources = {
  indiaReforms: 'https://documents1.worldbank.org/curated/en/814101517840592525/pdf/India-development-update-Indias-growth-story.pdf',
  chinaReforms: 'https://blogs.worldbank.org/en/eastasiapacific/reflections-on-forty-years-of-china-reforms',
  indiaTrade: 'https://thedocs.worldbank.org/en/doc/400139d320ead96a0ec624d3608d9b56-0310012025/original/India-Country-Economic-Memorandum-2024-0227c.pdf',
  chinaWto: 'https://www.wto.org/English/thewto_e/acc_e/a1_chine_e.htm',
  indiaWto: 'https://www.wto.org/english/thewto_e/countries_e/india_e.htm',
  indiaPorts: 'https://www.jnport.gov.in/page/location/c3VwbldzMHkvRjQ1d0R5TWltVkpKQT09',
  chinaPorts: 'https://documents1.worldbank.org/curated/en/099355105182214741/pdf/IDU0252045cf029fb04b3c0a3b8015c08103310d.pdf',
  portData: 'https://data.worldbank.org/indicator/IS.SHP.GOOD.TU',
  exchange: 'https://fred.stlouisfed.org/data/AEXCHUS',
  exchangeReform: 'https://www.elibrary.imf.org/view/journals/002/1996/040/article-A001-en.xml',
  exchange2005: 'https://www.imf.org/-/media/files/publications/wp/2026/english/wpiea2026084-source-pdf.pdf',
  chinaStimulus: 'https://documents1.worldbank.org/curated/en/611391468240606267/pdf/WPS5435.pdf',
  makeInIndia: 'https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&amp;reg=48&amp;relid=110017',
  gdpIndia: 'https://fred.stlouisfed.org/data/PCAGDPINA646NWDB',
  gdpChina: 'https://fred.stlouisfed.org/data/PCAGDPCNA646NWDB',
  indiaServices: 'https://www.federalreserve.gov/econres/notes/feds-notes/india-and-the-global-economy-20260408.html',
  shenzhen: 'https://documents1.worldbank.org/curated/en/294021468213279589/pdf/564470PUB0buil10Box349496B01PUBLIC1.pdf',
  bengaluru: 'https://gurugram.stpi.in/en/about-stpi-bengaluru',
};

export const visualSources = {
  bengaluru: 'https://commons.wikimedia.org/wiki/File:Wipro_EC_4,_Bangalore,_India_(2015).jpg',
  yangshan: 'https://commons.wikimedia.org/wiki/File:Yangshan_Deepwater_Port.jpg',
  photoLicense: 'https://creativecommons.org/licenses/by-sa/2.0/',
  map: 'https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/',
};

export function storyImage(file, height, alt, caption) {
  return `<figure class="story-image"><img src="/${file}.webp" width="1280" height="${height}" loading="lazy" decoding="async" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;
}

function infoAttributes(title, text) {
  return `data-info-title="${title}" data-info-text="${text}" aria-label="${title} – mehr erfahren"`;
}

function exportFlow(country, label, steps) {
  return `<div class="export-flow flow-${country}"><h4>${label}</h4><ol>${steps.map(([symbol, name, detail, explanation]) =>
    `<li><button type="button" class="flow-icon" aria-haspopup="dialog" aria-controls="story-info" ${infoAttributes(name, explanation)}>${icon(symbol)}</button><strong>${name}</strong><span>${detail}</span></li>`).join('')}</ol></div>`;
}

const mapPlaces = {
  india: ['Indien', 'Indien liegt in Südasien am Indischen Ozean. Der Hafen Nhava Sheva verbindet die Region Mumbai mit dem Seehandel über das Arabische Meer. Bengaluru liegt weiter südlich im Inland. IT-Teams dort können ihre Arbeit über Datenleitungen an Kunden im Ausland liefern.'],
  china: ['China', 'China liegt in Ostasien am Westpazifik. In den Küstenregionen verbinden Strassen, Schienen und Häfen Fabriken mit dem Weltmarkt. Über den Jangtse erreichen Waren aus dem Landesinneren den Raum Shanghai. Yangshan liegt südöstlich davon im Ostchinesischen Meer.'],
  zurich: ['Zürich', 'Hier kauft der fiktive IMS-Schüler Luca sein T-Shirt. Der Laden bezahlt seinen Lieferanten für die Ware. Wenn ein Schweizer Onlineshop IT-Arbeit nach Bengaluru auslagert, bezahlt er diese Dienstleistung separat.'],
  nhava: ['Nhava Sheva', 'Der Containerhafen bei Navi Mumbai nahm 1989 den Betrieb auf. Strassen und Schienen bringen Container aus dem Inland zum Hafen am Arabischen Meer und von dort weiter aufs Schiff.'],
  bengaluru: ['Bengaluru', 'Ab 1992 nutzte der Technologiepark in Bengaluru eine Satellitenverbindung, um Softwareexporte zu erleichtern. Ein Schweizer Kunde kann heute beispielsweise das Testen oder Betreiben eines Bestellsystems an ein Team dort vergeben.'],
  yangshan: ['Yangshan', 'Der Tiefwasserhafen südöstlich von Shanghai öffnete 2005. Das tiefere Wasser lässt grössere Containerschiffe anlegen. Eine Brücke verbindet das Terminal mit dem Festland.'],
};

const worldMap = readFileSync(new URL('./public/weltkarte.svg', import.meta.url), 'utf8')
  .replace('<svg ', '<svg class="world-map-graphic" role="group" aria-labelledby="world-map-title" aria-describedby="world-map-desc" ')
  .replace('<title>', '<title id="world-map-title">')
  .replace('<desc>', '<desc id="world-map-desc">')
  .replace(/data-map-place="([a-z]+)"/g, (_, place) =>
    `data-map-place="${place}" role="button" tabindex="0" aria-controls="map-selection story-info" ${infoAttributes(...mapPlaces[place])}`);

export const storyInfo = `<dialog class="story-info" id="story-info" aria-labelledby="story-info-title" aria-describedby="story-info-text">
  <h2 id="story-info-title"></h2><p id="story-info-text"></p>
  <form method="dialog"><button type="submit" autofocus>Schliessen</button></form>
</dialog>`;

// World Development Indicators (NY.GDP.PCAP.CD via FRED), rounded to whole US dollars.
export const wealth = [
  [1990, 371, 319], [1995, 375, 613], [2000, 443, 969], [2005, 710, 1778],
  [2010, 1348, 4629], [2015, 1584, 8175], [2020, 1907, 10627], [2024, 2592, 13293], [2025, 2702, 13862],
];

// Board of Governors of the Federal Reserve System, annual averages in CNY per USD.
const yuan = [
  5.7795, 8.6397, 8.3700, 8.3389, 8.3193, 8.3008, 8.2783, 8.2784, 8.2770,
  8.2771, 8.2772, 8.2768, 8.1936, 7.9723, 7.6058, 6.9477, 6.8307, 6.7696,
  6.4630, 6.3093, 6.1478, 6.1620, 6.2827, 6.6400, 6.7569, 6.6090, 6.9081,
  6.9042, 6.4508, 6.7290, 7.0809, 7.1957, 7.1875,
].map((value, index) => [1993 + index, value]);

const format = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 2 });
const countrySeries = [['Indien', 'india'], ['China', 'china']];

function historyPlot({ id, title, unit, rows, series, ticks, years, marker, sources, digits = 0 }) {
  const start = rows[0][0];
  const end = rows.at(-1)[0];
  const x = year => 65 + 393 * (year - start) / (end - start);
  const y = value => 169 - 145 * (value - ticks[0]) / (ticks.at(-1) - ticks[0]);
  const tracks = series.map(([, name], index) => ({ name, points: rows.map(row => `${x(row[0])},${y(row[index + 1])}`).join(' ') }));
  const positions = rows.map(([year, ...values]) => [year, x(year), ...values.map(value => [y(value), value])]);
  return `<div class="stat-rail"><figure class="history-plot story-card" data-reveal>
    <figcaption id="${id}-caption"><h3>${title}</h3><p>${unit}</p></figcaption>
    ${sourceInfo(title, sources)}
    <div class="plot-area" data-positions='${JSON.stringify(positions)}' data-series='${JSON.stringify(series)}' data-digits="${digits}">
    <svg viewBox="0 0 484 205" aria-hidden="true">
      <defs>${tracks.map(({ points }, index) => `<mask id="${id}-trace-${index}" maskUnits="userSpaceOnUse" x="0" y="0" width="484" height="205"><polyline class="plot-trace" points="${points}" pathLength="1"/></mask>`).join('')}</defs>
      ${ticks.map(tick => `<line class="plot-grid" x1="65" y1="${y(tick)}" x2="458" y2="${y(tick)}"/><text x="57" y="${y(tick) + 4}" text-anchor="end">${format.format(tick)}</text>`).join('')}
      ${marker ? `<line class="plot-marker" x1="${x(marker)}" x2="${x(marker)}" y1="24" y2="169"/>` : ''}
      ${years.map(year => `<text x="${x(year)}" y="192" text-anchor="middle">${year}</text>`).join('')}
      ${tracks.map(({ name, points }, index) => `<polyline class="plot-${name} plot-data" points="${points}" mask="url(#${id}-trace-${index})"/>`).join('')}
      <g class="plot-cursor" hidden><line x1="0" x2="0" y1="24" y2="169"/>${series.map(([, name]) => `<circle class="point-${name}" r="4.8"/>`).join('')}</g>
    </svg>
    <input class="plot-index" type="range" min="0" max="${rows.length - 1}" value="0" aria-label="Jahr im Diagramm auswählen" aria-describedby="${id}-caption" hidden>
    <div class="plot-tooltip" aria-hidden="true" hidden></div>
    </div>
    ${series.length > 1 ? `<div class="plot-legend" aria-hidden="true">${series.map(([label]) => `<span>${label}</span>`).join('')}</div>` : ''}
  </figure></div>`;
}

export const wealthPlot = historyPlot({
  id: 'bip', title: 'BIP pro Kopf', unit: 'Laufende US-Dollar pro Einwohner', rows: wealth,
  series: countrySeries, ticks: [0, 5000, 10000, 15000], years: [1990, 2000, 2010, 2020, 2025],
  sources: [[economicSources.gdpIndia, 'Weltbank/FRED · Indien'], [economicSources.gdpChina, 'Weltbank/FRED · China']],
});

function barPair(title, groups, unit, ceiling, sources) {
  return `<div class="stat-rail"><figure class="history-bars story-card" data-reveal><figcaption><h3>${title}</h3><p>${unit}</p></figcaption>
    ${sourceInfo(title, sources)}
    <div class="history-scale" aria-hidden="true"><span>0</span><span>${format.format(ceiling / 2)}</span><span>${format.format(ceiling)}</span></div>
    ${groups.map(([label, india, china]) => `<div class="history-bars-group"><h4>${label}</h4>${[india, china].map((value, i) =>
      `<div class="history-bar-row"><span>${countrySeries[i][0]}</span><div class="history-track" aria-hidden="true"><span class="bar-${countrySeries[i][1]}" style="--value:${value / ceiling * 100}%"></span></div><strong>${format.format(value)}</strong></div>`).join('')}</div>`).join('')}
  </figure></div>`;
}

export const earlyHistory = `<div class="timeline-rail"><ol class="history-timeline" data-spread aria-label="Wegmarken vor 1990">
  <li class="story-card"><time datetime="1947">1947</time><h3>Indien wird unabhängig</h3><p>Die Regierung setzt auf Planung und staatliche Betriebe, daneben arbeiten private Unternehmen. Für den Ausbau vieler Betriebe und für Importe braucht es Genehmigungen.</p>${sourceInfo('Indien 1947', [[economicSources.indiaReforms, 'Weltbank · India Development Update']])}</li>
  <li class="story-card"><time datetime="1949">1949</time><h3>Die Volksrepublik China entsteht</h3><p>China baut eine zentral gelenkte Wirtschaft auf. Staatliche Pläne legen fest, was Betriebe produzieren und wie Ressourcen verteilt werden.</p>${sourceInfo('China 1949', [[economicSources.chinaReforms, 'Weltbank · Chinas Reformen']])}</li>
  <li class="story-card"><time datetime="1978">1978–1980</time><h3>China öffnet erste Regionen</h3><p>Die Reformen starten auf dem Land. Ab 1980 erproben Sonderwirtschaftszonen wie Shenzhen neue Regeln für Investitionen und Produktion für den Weltmarkt.</p>${sourceInfo('China 1978–1980', [[economicSources.chinaReforms, 'Weltbank · Chinas Reformen']])}</li>
</ol></div>`;

export const exchangeStory = `<section class="story-section history-section" id="wechselkurs" aria-labelledby="wechselkurs-title">
  <header class="story-heading"><span class="story-period">1994–2005</span><h2 id="wechselkurs-title">Was kostet ein Dollar in Yuan?</h2></header>
  <div class="history-content">
    <div class="history-text"><p>1994 vereinte China seine zwei Wechselkurse zu einem Kurs nahe dem bisherigen Devisenmarkt. In der Folge lag der Yuan jahrelang eng am Dollar. 2005 führte China ein flexibleres, weiterhin gesteuertes System ein. Danach wertete der Yuan zunächst auf.</p>
    <p>Die Grafik zeigt <strong>Yuan pro US-Dollar</strong>. Je höher der Wert, desto mehr Yuan kostet ein Dollar. Waren mit gleichbleibendem Yuanpreis können dadurch für Käufer im Ausland günstiger werden. Importierte Bauteile und Rohstoffe können sich gleichzeitig verteuern.</p></div>
    ${historyPlot({ id: 'yuan-kurs', title: 'Yuan je US-Dollar', unit: 'Jahresdurchschnitt, 1993–2025', rows: yuan, series: [['Yuan je US-Dollar', 'yuan']], ticks: [5, 6, 7, 8, 9], years: [1993, 2005, 2015, 2025], marker: 2005, digits: 2, sources: [[economicSources.exchange, 'Federal Reserve · Jahresreihe'], [economicSources.exchangeReform, 'IWF · Reform 1994'], [economicSources.exchange2005, 'IWF · Reform 2005']] })}
    <p class="history-note">Die gestrichelte Linie markiert die Reform von 2005. Die Achse zeigt Werte von 5 bis 9 Yuan pro Dollar.</p>
    <p class="history-note">Ein Schweizer Händler bestellt eine Partie T-Shirts für 720 Yuan. Bei 8 Yuan pro Dollar entspricht das 90 US-Dollar, bei 6 Yuan pro Dollar 120 US-Dollar. Für den Betrag in Franken zählt zusätzlich der Dollarkurs. Bis ein Shirt im Zürcher Laden liegt, kommen etwa Transport- und Vertriebskosten hinzu.</p>
  </div>
</section>`;

export const exportStory = `<section class="story-section history-section" id="export" aria-labelledby="export-title">
  <header class="story-heading"><span class="story-period">1980–2001</span><h2 id="export-title">Ein T-Shirt und ein IT-Auftrag</h2><p>Zwei Beispiele zeigen, wie China und Indien Kunden im Ausland erreichten.</p></header>
  <div class="export-scenes" data-spread>
    <article class="story-card export-scene">
      ${storyImage('textilfabrik', 720, 'Beschäftigte arbeiten an langen Reihen von Nähmaschinen', 'KI-Illustration einer chinesischen Textilfabrik der 1990er-Jahre')}
      <h3>China baut für den Weltmarkt</h3><p>Ab 1980 erprobt Shenzhen in einer Sonderwirtschaftszone neue Regeln. Hongkong liegt gleich nebenan. Von dort kommen Kapital, Geschäftskontakte und Erfahrung im Export. Mit Fabriken, Zulieferern und Häfen kann die Küstenregion grosse Bestellungen abwickeln. 2001 tritt China der Welthandelsorganisation (WTO) bei.</p>
      ${sourceInfo('Chinas Exportindustrie', [[economicSources.shenzhen, 'Weltbank · Sonderwirtschaftszone Shenzhen'], [economicSources.chinaWto, 'WTO · Chinas Beitritt']])}
    </article>
    <article class="story-card export-scene">
      ${storyImage('bengaluru', 680, 'Bürogebäude des IT-Unternehmens Wipro in Bengaluru', 'Wipro-Campus, Bengaluru, 2015 · Ramesh NG, CC BY-SA 2.0')}
      <h3>Indien liefert Arbeit über Datenleitungen</h3><p>In Bengaluru nimmt 1992 eine Satellitenverbindung für Softwareexporte den Betrieb auf. Teams können Programme und Daten an Kunden im Ausland übertragen. Diese geben Aufgaben wie Entwicklung, Tests oder IT-Betrieb an indische Firmen ab. Das nennt man Outsourcing. Indien gehört 1995 zu den Gründungsmitgliedern der WTO.</p>
      ${sourceInfo('Indiens Softwareexporte und Bildnachweis', [[economicSources.bengaluru, 'STPI · Geschichte des Standorts Bengaluru'], [economicSources.indiaWto, 'WTO · Indien'], [visualSources.bengaluru, 'Originalfoto · Ramesh NG, verkleinert und im Ausschnitt gezeigt'], [visualSources.photoLicense, 'Fotolizenz · CC BY-SA 2.0']])}
    </article>
  </div>
  <div class="history-content">
    <div class="export-flows" data-reveal>
      <h3>Zwei Wege zu Schweizer Kunden</h3>
      <p class="interaction-hint">Wähle ein Symbol für mehr Details.</p>
      ${exportFlow('china', 'China · Warenexport', [
        ['factory', 'Fabrik', 'Näht T-Shirts', 'Die Fabrik kauft Stoff ein, lässt ihn zuschneiden und näht die Teile zusammen. Der Auftrag bringt Einnahmen für den Betrieb und Arbeit für Beschäftigte und Zulieferer.'],
        ['ship', 'Containerhafen', 'Verschifft die Ware', 'Die Fabrik verpackt die Shirts. Ein Lastwagen oder Zug bringt den Container zum Terminal. Dort hebt ihn ein Kran auf ein Frachtschiff.'],
        ['shop', 'Schweizer Laden', 'Verkauft das T-Shirt', 'Luca bezahlt das T-Shirt im Laden. Aus dem Verkauf finanziert der Händler unter anderem den Einkauf, das Personal und die Ladenmiete.'],
      ])}
      ${exportFlow('india', 'Indien · IT-Outsourcing', [
        ['code', 'IT-Team', 'Entwickelt und testet Code', 'Ein Team in Bengaluru übernimmt einen Auftrag des Schweizer Händlers. Es könnte beispielsweise testen, ob das Bestellsystem mit allen gängigen Zahlungsmethoden funktioniert.'],
        ['network', 'Datenverbindung', 'Überträgt Software und Updates', 'Das Team liefert Code, Fehlerberichte und Updates digital. Auch die Zusammenarbeit mit dem Schweizer Kunden läuft über Datenverbindungen.'],
        ['shop', 'Schweizer Onlineshop', 'Nutzt die Software', 'Luca bezahlt den Shop für seine Kopfhörer. Der Shop bezahlt das indische IT-Unternehmen separat für den Betrieb des Bestellsystems.'],
      ])}
    </div>
    ${barPair('Anteil an den weltweiten Warenexporten', [['2000', .6, 3.9], ['2024', 1.8, 14.7]], 'Prozent der weltweiten Warenexporte', 16, [[economicSources.indiaTrade, 'Weltbank · Country Economic Memorandum, Kapitel 2'], [economicSources.indiaWto, 'WTO · Indien'], [economicSources.chinaWto, 'WTO · China']])}
    <p class="history-note">Die Balken beziehen sich auf Waren wie Maschinen und Textilien. Für IT und andere Dienstleistungen gibt es eigene Handelsstatistiken.</p>
  </div>
</section>`;

export const portsStory = `<section id="lage" class="story-section history-section" aria-labelledby="lage-title">
    <header class="story-heading">${icon('globe')}<h2 id="lage-title">Wie Fabriken ans Meer kamen</h2><p>Zwischen Werkstor und Weltmarkt liegen Strassen, Schienen, Flüsse und Containerterminals.</p></header>
    <figure class="world-map">
      <p class="interaction-hint">Wähle auf der Karte ein Land oder einen markierten Ort.</p>
      <div class="world-map-stage" data-reveal>${worldMap}</div>
      <figcaption>
        <div class="map-selection" id="map-selection" aria-live="polite"><div hidden><h3></h3><p></p></div></div>
        ${sourceInfo('Kartendaten und Lage der Häfen', [[visualSources.map, 'Natural Earth · Kartendaten'], ['https://www.jnport.gov.in/page/location-/SVdqV3piUHlEaDVMQ2xyTmtuMkh0UT09', 'JNPA · Lage von Nhava Sheva'], ['https://kab.sww.sh.gov.cn/English/009003/009003002/about.html', 'Stadt Shanghai · Gewässer und Hafen']])}
      </figcaption>
    </figure>
    <div class="port-scene">
      ${storyImage('yangshan', 820, 'Luftaufnahme der aufgeschütteten Hafenflächen und der roten Kräne in Yangshan', 'Tiefwasserhafen Yangshan, 2007 · YHBEST1, gemeinfrei')}
      <div><h3>Wo der Container aufs Schiff kommt</h3><p>Nhava Sheva ging 1989 in Betrieb. In Shanghai nahm Yangshan 2005 den Betrieb auf. Das tiefe Wasser lässt grössere Seeschiffe anlegen. Auf der Fahrt von der Fabrik zum Schiff zählt auch, wie gut das Terminal an Strassen, Schienen und Binnenhäfen angeschlossen ist.</p>
      ${sourceInfo('Hafenentwicklung und Bildnachweis', [[economicSources.chinaPorts, 'Weltbank · Entwicklung chinesischer Häfen'], [economicSources.indiaPorts, 'JNPA · Lage und Geschichte'], [visualSources.yangshan, 'Originalfoto · YHBEST1, verkleinert']])}</div>
    </div>
    <div class="history-content history-after-map">
      ${barPair('Containerumschlag der Seehäfen', [['2024', 23.9, 299.7]], 'Millionen TEU', 300, [[economicSources.indiaPorts, 'JNPA · Lage und Geschichte'], [economicSources.chinaPorts, 'Weltbank · Developing China’s Ports'], [economicSources.portData, 'UNCTAD · Containerdaten via Weltbank']])}
      <p class="history-note">Ein TEU entspricht einem Standardcontainer von 20 Fuss Länge. Erfasst werden Containerbewegungen in Häfen, also auch Importe und Umladungen.</p>
    </div>
  </section>`;
