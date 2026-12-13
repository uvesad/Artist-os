// Portable, dependency-free data operations shared by the UI and tests.
const keys = ['releases', 'expenses', 'contents'];
const isText = value => typeof value === 'string';
const isMoney = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const fields = {
  releases: ['id','title','artist','releaseType','date','genre','mood','status','coverUrl','links','notes','editorialPitch','marketingPlan'],
  expenses: ['id','date','concept','category','releaseId','provider','status','notes'],
  contents: ['id','title','network','releaseId','status','publishDate','caption','hashtags','finalLink','notes']
};
function validate(data) {
  if (!data || !isMoney(data.monthlyLimit)) throw Error('Invalid monthly limit');
  for (const key of keys) {
    if (!Array.isArray(data[key])) throw Error('Invalid collection: ' + key);
    const ids = new Set();
    for (const record of data[key]) {
      if (!record || !fields[key].every(field => isText(record[field])) || !record.id || ids.has(record.id)) throw Error('Invalid or duplicate record: ' + key);
      ids.add(record.id);
      if (key === 'releases' && (!isMoney(record.budget) || !Array.isArray(record.checklist) || !record.checklist.every(isText) || !Array.isArray(record.tiktokIdeas) || !record.tiktokIdeas.every(isText))) throw Error('Invalid release details');
      if (key === 'expenses' && !isMoney(record.amount)) throw Error('Invalid expense amount');
    }
  }
  return Object.fromEntries([...keys, 'monthlyLimit'].map(key => [key, data[key]]));
}
export function encodeBackup(data) {
  return JSON.stringify({ format: 'artist-os', version: 1, data: validate(data) }, null, 2);
}
export function decodeBackup(text) {
  const envelope = JSON.parse(text);
  if (!envelope || envelope.format !== 'artist-os' || envelope.version !== 1) throw Error('Unsupported backup format');
  return validate(envelope.data);
}
export function monthStats(expenses, limit, month) {
  const monthExpenses = expenses.filter(expense => expense.date?.startsWith(month));
  const cents = monthExpenses.reduce((sum, expense) => sum + Math.round(Number(expense.amount || 0) * 100), 0);
  const monthTotal = cents / 100;
  const remaining = (Math.round(limit * 100) - cents) / 100;
  return { monthExpenses, monthTotal, remaining, ratio: limit > 0 ? Math.min(monthTotal / limit * 100, 140) : monthTotal > 0 ? 140 : 0 };
}
export function removeRecord(data, collection, id) {
  if (!keys.includes(collection)) throw Error('Unknown collection');
  const next = Object.fromEntries(keys.map(key => [key, data[key]]));
  next[collection] = data[collection].filter(record => record.id !== id);
  if (collection === 'releases') {
    for (const key of ['expenses', 'contents']) next[key] = data[key].map(record => record.releaseId === id ? { ...record, releaseId: '' } : record);
  }
  return next;
}
