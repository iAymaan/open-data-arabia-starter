# Open Data Arabia Starter

Turn a CSV dataset into a bilingual Arabic and English page with search, filters, an accessible chart and a data table. No build step or dependencies.

[Open the live demo](https://iaymaan.github.io/open-data-arabia-starter/)

## Use your own data

Replace [data.csv](data.csv) with a UTF-8, comma-delimited CSV. The sample consists of synthetic values about project counts in Arab cities. Use data you have permission to publish. Update the source notice in `index.html` and the Arabic and English copy in `app.mjs`.

| Column | Value |
| --- | --- |
| `city_ar`, `city_en` | City name in Arabic and English |
| `country_ar`, `country_en` | Country name in Arabic and English |
| `year` | Four-digit year |
| `projects` | Non-negative integer count |

Use the same country labels consistently. The chart aggregates the filtered project counts by country and the CSV link downloads the original dataset.

Serve the directory through `python3 -m http.server 3000`, or publish its root with GitHub Pages. Run `node --test` with Node.js 22 or later.

## بالعربي

القالب يعرض ملف CSV بالعربي والإنجليزي، مع البحث حسب المدينة أو الدولة والفلاتر حسب السنة والدولة. استبدل البيانات التجريبية بملفك، وعدّل اسم المصدر ونص الصفحة قبل النشر.

Licensed under [MIT](LICENSE).
