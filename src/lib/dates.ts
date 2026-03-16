export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isYesterday(a: string, b: string) {
  // retorna true se a = dia anterior a b
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  const diff = (db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24);
  return diff === 1;
}
