export function parse(text, delimiter, limit = Infinity) {
  if (!text) return [];
  const rows = [];
  let row = [], value = '', quoted = false, closed = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char !== '"') value += char;
      else if (text[i + 1] === '"') { value += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (char === delimiter || char === '\n' || char === '\r') {
      row.push(value);
      value = '';
      closed = false;
      if (char !== delimiter) {
        rows.push(row);
        if (rows.length === limit) return rows;
        row = [];
        if (char === '\r' && text[i + 1] === '\n') i++;
      }
    } else if (closed) {
      throw new Error('يوجد نص بعد إغلاق علامة اقتباس في أحد الحقول.');
    } else if (char === '"' && !value) {
      quoted = true;
    } else {
      value += char;
    }
  }
  if (quoted) throw new Error('يوجد حقل بعلامة اقتباس غير مغلقة.');
  if (row.length || value || closed || !/[\r\n]$/.test(text)) {
    rows.push([...row, value]);
  }
  return rows;
}
