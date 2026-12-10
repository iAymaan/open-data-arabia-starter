import { parse } from './csv.mjs';

const fields = ['city_ar', 'city_en', 'country_ar', 'country_en', 'year', 'projects'];

export function readData(text) {
  const [header, ...rows] = parse(text.replace(/^\uFEFF/, ''), ',');
  if (!header || new Set(header).size !== header.length || fields.some(field => !header.includes(field))) {
    throw new Error('Check the CSV column headers.');
  }
  return rows.filter(row => row.some(cell => cell.trim())).map((row, index) => {
    const values = Object.fromEntries(fields.map(key => [key, row[header.indexOf(key)]?.trim()]));
    if (row.length !== header.length || Object.values(values).some(value => !value)
      || !/^\d{4}$/.test(values.year) || !/^\d+$/.test(values.projects) || !Number.isSafeInteger(Number(values.projects))) {
      throw new Error(`Invalid data row ${index + 2}.`);
    }
    return { ...values, projects: Number(values.projects) };
  });
}

export function filterData(rows, { query = '', country = '', year = '' }) {
  const search = query.trim().toLocaleLowerCase();
  return rows.filter(row => (!country || row.country_en === country) && (!year || row.year === year)
    && (!search || [row.city_ar, row.city_en, row.country_ar, row.country_en].some(value => value.toLocaleLowerCase().includes(search))));
}

export function summarize(rows) {
  const countries = new Map();
  for (const row of rows) {
    const country = countries.get(row.country_en) ?? { en: row.country_en, ar: row.country_ar, total: 0 };
    country.total += row.projects;
    countries.set(row.country_en, country);
  }
  return [...countries.values()].sort((a, b) => b.total - a.total || a.en.localeCompare(b.en));
}
