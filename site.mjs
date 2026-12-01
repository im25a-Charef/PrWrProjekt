import { sourceInfo } from './icons.mjs';

const sources = {
  india: 'https://documents1.worldbank.org/curated/en/814101517840592525/pdf/India-development-update-Indias-growth-story.pdf',
  china: 'https://blogs.worldbank.org/en/eastasiapacific/reflections-on-forty-years-of-china-reforms',
  energyIndia: 'https://www.iea.org/reports/india-energy-outlook-2021/energy-in-india-today',
  energyChina: 'https://www.iea.org/reports/coal-2024/executive-summary',
  total: 'https://ourworldindata.org/grapher/annual-co2-emissions-per-country?country=IND~CHN&amp;time=1990..2024',
  perCapita: 'https://ourworldindata.org/grapher/co-emissions-per-capita?country=IND~CHN&amp;time=1990..2024',
};

export const chapters = new Map([
  ['/industrialisierung', {
    label: 'Industrialisierung',
    title: 'Zwei Wege zur Industrialisierung',
    intro: 'China und Indien öffneten ihre Wirtschaft zu unterschiedlichen Zeitpunkten. In beiden Ländern änderten die Reformen, wie Unternehmen produzierten, investierten und Handel trieben.',
    body: `<div class="paired">
      <article class="panel india"><h2>Indien</h2><p class="display-date">1991</p>
        <h3>Weniger Hürden für Unternehmen</h3>
        <p>Nach einer Zahlungsbilanzkrise lockerte Indien die staatlichen Vorschriften für die Industrie und senkte Handelshürden. Die Reformen erleichterten ausländische Investitionen. In den folgenden Jahren wuchsen sowohl die Industrie als auch die Dienstleistungen.</p>
        ${sourceInfo('Indiens Reformen', [[sources.india, 'Weltbank · India’s Growth Story']])}
      </article>
      <article class="panel china"><h2>China</h2><p class="display-date">1978</p>
        <h3>Schrittweise Öffnung</h3>
        <p>China leitete 1978 Reformen ein. Die ersten Sonderwirtschaftszonen entstanden 1980 und erprobten neue Regeln für Unternehmen und Investitionen. 2001 trat China der Welthandelsorganisation bei.</p>
        ${sourceInfo('Chinas Reformen', [[sources.china, 'Weltbank · Chinas Reformen']])}
      </article>
    </div>`,
  }],
  ['/energie', {
    label: 'Energie',
    title: 'Kohle als Grundlage des Wachstums',
    intro: 'Fabriken und wachsende Städte brauchen Strom, Wärme und Baustoffe. In beiden Ländern half Kohle, diesen Bedarf zu decken.',
    body: `<div class="paired">
      <article class="panel india"><h2>Indien</h2><h3>Strom und Industrie</h3>
        <p>Kohle lieferte Brennstoff für den Ausbau der Stromerzeugung und für die Industrie. Gleichzeitig wuchs die Bedeutung von Erdöl im Strassenverkehr, weil mehr Menschen Fahrzeuge nutzten.</p>
        ${sourceInfo('Indiens Energiesektor', [[sources.energyIndia, 'IEA · India Energy Outlook 2021']])}
      </article>
      <article class="panel china"><h2>China</h2><h3>Ein Stromsystem im Umbau</h3>
        <p>Chinas Kohlekraftwerke tragen einen grossen Teil der Stromversorgung. Zugleich baut das Land Wind- und Solaranlagen aus. Wie viel Kohle zum Einsatz kommt, hängt auch davon ab, wie schnell der Strombedarf wächst.</p>
        ${sourceInfo('Chinas Energiesektor', [[sources.energyChina, 'IEA · Coal 2024']])}
      </article>
    </div>
    <p class="explainer"><strong>Energieträger</strong> sind Quellen, aus denen Energie gewonnen wird. Kohle und Erdöl sind fossile Energieträger. Bei ihrer Verbrennung entsteht unter anderem CO₂.</p>`,
  }],
  ['/emissionen', {
    label: 'Emissionen',
    title: 'CO₂ im Vergleich',
    intro: 'Die jährlichen CO₂-Emissionen waren 2024 in beiden Ländern höher als 1990. Schalte zwischen der Gesamtmenge und dem Durchschnitt pro Person um.',
    body: '',
  }],
  ['/fazit', {
    label: 'Fazit',
    title: 'Was der Vergleich zeigt',
    intro: 'Reformen, Industrialisierung und der Ausbau der Energieversorgung prägten beide Länder. Ihre Emissionsentwicklung unterscheidet sich dennoch deutlich.',
    body: `<div class="article-copy">
      <h2>Die Rolle des Energiesystems</h2>
      <p>Die Wirtschaftsreformen geben den historischen Rahmen. Das Energiesystem erklärt einen Teil der Entwicklung. Strom aus Kohle und der Einsatz fossiler Brennstoffe in Industrie und Verkehr setzen CO₂ frei.</p>
      <h2>Die Wahl der Kennzahl</h2>
      <p>2024 lag China sowohl bei der Gesamtmenge als auch pro Person über Indien. Die Gesamtmenge beschreibt den Beitrag eines Landes zum jährlichen Ausstoss. Der Wert pro Person setzt denselben Ausstoss ins Verhältnis zur Bevölkerung.</p>
      <h2>Die Grenzen des Vergleichs</h2>
      <p>Die Zahlen erfassen CO₂ aus fossilen Brennstoffen und Industrieprozessen innerhalb der Landesgrenzen. Für eine breitere ökologische Bilanz wären auch Landnutzung, weitere Treibhausgase und der internationale Handel relevant.</p>
      ${sourceInfo('Datendefinition', [[sources.total, 'Datendefinition von Our World in Data']])}
    </div>`,
  }],
  ['/quellen', {
    label: 'Quellen',
    title: 'Quellen und Bildnachweise',
    intro: 'Grundlagen für die Kapitel zur Wirtschaftsgeschichte, Energie und zu den territorialen CO₂-Emissionen.',
    body: `<div class="article-copy">
      <h2>Wirtschaftsgeschichte</h2>${sourceInfo('Wirtschaftsgeschichte', [[sources.india, 'Weltbank · India Development Update, 2018'], [sources.china, 'Weltbank · Reflections on Forty Years of China’s Reforms, 2018']])}
      <h2>Energie</h2>${sourceInfo('Energie', [[sources.energyIndia, 'IEA · India Energy Outlook 2021'], [sources.energyChina, 'IEA · Coal 2024']])}
      <h2>Emissionsdaten</h2>${sourceInfo('Emissionsdaten', [[sources.total, 'Global Carbon Budget (2026), via Our World in Data · jährliche CO₂-Emissionen'], [sources.perCapita, 'Global Carbon Budget (2026) und Bevölkerungsdaten, via Our World in Data · CO₂ pro Person']])}
      <p>Das Diagramm zeigt vier ausgewählte Jahre. Die Gesamtwerte wurden in Milliarden Tonnen umgerechnet, alle angezeigten Werte sind auf zwei Dezimalstellen gerundet.</p>
      <h2>Startseitenbilder</h2><p>Die zwei Fotomontagen wurden vom Projektteam für die Startseite bereitgestellt. Sie dienen der Illustration.</p>
      <h2>Karten</h2><p>Die Länderumrisse wurden nach der Projektskizze vereinfacht gezeichnet. Sie dienen der Orientierung.</p>
    </div>`,
  }],
]);

export { home } from './startseite.mjs';

// Territorial fossil and industrial CO₂, Global Carbon Budget (2026) via OWID.
// Each row has the year, India and China totals in tonnes, then India and China per capita.
const observations = [
  [1990, 584082300, 2488301600, 0.68, 2.16],
  [2000, 959811600, 3658905000, 0.91, 2.88],
  [2010, 1679223300, 8686878000, 1.35, 6.43],
  [2024, 3175552500, 12401107000, 2.19, 8.74],
];
const format = new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function comparison(metric, route = '/emissionen') {
  const perCapita = metric === 'pro-kopf';
  const unit = perCapita ? 'Tonnen pro Person' : 'Milliarden Tonnen';
  const label = perCapita ? 'CO₂ pro Person' : 'CO₂ gesamt';
  const scale = perCapita ? 10 : 14;
  const rows = observations.map(([year, india, china, indiaPerCapita, chinaPerCapita]) =>
    perCapita ? [year, indiaPerCapita, chinaPerCapita] : [year, india / 1e9, china / 1e9]);

  return `<section class="comparison story-card" id="vergleich" aria-labelledby="vergleich-titel">
    <h2 id="vergleich-titel">${label}</h2>
    ${sourceInfo(label, [[perCapita ? sources.perCapita : sources.total, `Global Carbon Budget (2026), via Our World in Data${perCapita ? ', mit Bevölkerungsdaten' : ''}`]])}
    <form action="${route}#vergleich" method="get" class="metric-form">
      <label for="kennzahl">Kennzahl</label>
      <select id="kennzahl" name="kennzahl">
        <option value="gesamt"${perCapita ? '' : ' selected'}>CO₂ gesamt</option>
        <option value="pro-kopf"${perCapita ? ' selected' : ''}>CO₂ pro Person</option>
      </select>
      <button type="submit">Anzeigen</button>
    </form>
    <p class="chart-unit">Jahreswerte in ${unit}</p>
    <div class="chart" aria-hidden="true" data-reveal>
      <div class="chart-scale"><span>0</span><span>${scale / 2}</span><span>${scale}</span></div>
      ${rows.map(([year, india, china]) => `<div class="chart-year">
        <strong>${year}</strong>
        <div class="chart-bars"><span class="bar bar-india" style="--value:${100 * india / scale}%"></span><span class="bar bar-china" style="--value:${100 * china / scale}%"></span></div>
      </div>`).join('')}
      <div class="legend"><span><i class="bar-india"></i> Indien</span><span><i class="bar-china"></i> China</span></div>
    </div>
    <table>
      <caption>Ausgewählte Jahre · ${unit}</caption>
      <thead><tr><th scope="col">Jahr</th><th scope="col">Indien</th><th scope="col">China</th></tr></thead>
      <tbody>${rows.map(([year, india, china]) => `<tr><th scope="row">${year}</th><td>${format.format(india)}</td><td>${format.format(china)}</td></tr>`).join('')}</tbody>
    </table>
    <p class="credit">Die Daten erfassen CO₂ aus fossilen Brennstoffen und Industrieprozessen.</p>
  </section>`;
}
