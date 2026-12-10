import { readData, filterData, summarize } from './data.mjs';

const get = id => document.getElementById(id);
const copy = {
  ar: ['استكشف البيانات المفتوحة', 'قالب ثنائي اللغة للبحث في البيانات وتصفيتها وعرضها كجدول ورسم بياني.', 'البحث والتصفية', 'بيانات تجريبية مصطنعة عن عدد المشاريع في مدن عربية.', 'المدينة أو الدولة', 'الدولة', 'السنة', 'إجمالي المشاريع حسب الدولة', 'البيانات', 'المدينة', 'الدولة', 'السنة', 'المشاريع', 'نزّل البيانات بصيغة CSV'],
  en: ['Explore open data', 'A bilingual template for searching, filtering and visualizing datasets.', 'Search and filter', 'Synthetic sample data about project counts in Arab cities.', 'City or country', 'Country', 'Year', 'Projects by country', 'Dataset', 'City', 'Country', 'Year', 'Projects', 'Download CSV'],
};
const textIds = ['page-title', 'intro', 'filters-title', 'source-note', 'search-label', 'country-label', 'year-label', 'chart-title', 'table-title', 'city-head', 'country-head', 'year-head', 'projects-head', 'csv-link'];
let language = 'ar';
let data = [];
let failed = false;
let ready = false;

function options(select, pairs) {
  const previous = select.value;
  select.replaceChildren(new Option(language === 'ar' ? 'الكل' : 'All', ''), ...pairs.map(([key, name]) => new Option(name, key)));
  select.value = previous || '';
}

function render() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  for (const [index, id] of textIds.entries()) get(id).textContent = copy[language][index];
  get('language').textContent = language === 'ar' ? 'English' : 'العربية';
  get('language').lang = language === 'ar' ? 'en' : 'ar';
  const countries = new Map(data.map(row => [row.country_en, row['country_' + language]]));
  options(get('country'), [...countries].sort((a, b) => a[1].localeCompare(b[1], language)));
  options(get('year'), [...new Set(data.map(row => row.year))].sort().reverse().map(year => [year, year]));
  const rows = filterData(data, { query: get('search').value, country: get('country').value, year: get('year').value });
  const body = get('rows');
  body.replaceChildren();
  for (const row of rows) {
    const tr = body.insertRow();
    for (const text of [row['city_' + language], row['country_' + language], row.year, row.projects]) tr.insertCell().textContent = text;
  }
  const chart = get('chart');
  chart.replaceChildren();
  const totals = summarize(rows);
  for (const country of totals) {
    const line = document.createElement('div');
    line.className = 'bar-row';
    const name = document.createElement('span');
    name.textContent = country[language];
    const track = document.createElement('div');
    track.className = 'track';
    track.setAttribute('aria-hidden', 'true');
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.width = `${country.total / (totals[0].total || 1) * 100}%`;
    const value = document.createElement('strong');
    value.textContent = country.total.toLocaleString(language);
    track.append(bar);
    line.append(name, track, value);
    chart.append(line);
  }
  get('status').textContent = failed ? (language === 'ar' ? 'تعذّر تحميل بيانات CSV.' : 'Could not load the CSV dataset.')
    : !ready ? (language === 'ar' ? 'جارٍ تحميل البيانات…' : 'Loading dataset…')
      : (language === 'ar' ? `${rows.length} نتيجة من ${data.length}` : `${rows.length} of ${data.length} results`);
}

get('language').onclick = () => { language = language === 'ar' ? 'en' : 'ar'; render(); };
get('search').oninput = render;
for (const field of ['country', 'year']) get(field).onchange = render;
render();
try {
  const response = await fetch('./data.csv');
  if (!response.ok) throw new Error('CSV could not be loaded');
  data = readData(await response.text());
  ready = true;
} catch {
  failed = true;
}
render();
