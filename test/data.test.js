import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeBackup, decodeBackup, monthStats, removeRecord } from '../src/data.js';

const sample = { monthlyLimit: 100, releases: [{ id:'r', title:'Single', artist:'Artist', releaseType:'single', date:'2026-12-01', genre:'pop', mood:'calm', status:'idea', coverUrl:'', links:'', notes:'', editorialPitch:'', marketingPlan:'', budget:0, checklist:[], tiktokIdeas:[] }], expenses:[{id:'e', date:'2026-12-02', concept:'Art', category:'Arte', amount:12.34, releaseId:'r', provider:'', status:'pagado', notes:''}], contents:[{id:'c', title:'Clip', network:'TikTok', releaseId:'r', status:'idea', publishDate:'', caption:'', hashtags:'', finalLink:'', notes:''}] };
test('portable backup round trip preserves data', () => assert.deepEqual(decodeBackup(encodeBackup(sample)), sample));
test('rejects invalid format and malformed records', () => {
  assert.throws(() => decodeBackup('{}'));
  assert.throws(() => decodeBackup('not json'));
  assert.throws(() => encodeBackup({...sample, monthlyLimit:-1}));
  assert.throws(() => encodeBackup({...sample, releases:[...sample.releases,...sample.releases]}));
  assert.throws(() => encodeBackup({...sample, expenses:[{...sample.expenses[0], amount:'12'}]}));
});
test('monthly totals use cents and exclude other months', () => {
  const result = monthStats([{date:'2026-12-01',amount:0.1},{date:'2026-12-02',amount:0.2},{date:'2026-11-02',amount:50}],100,'2026-12');
  assert.equal(result.monthTotal, 0.3);
  assert.equal(result.remaining, 99.7);
  assert.equal(result.monthExpenses.length, 2);
});
test('zero budget with spending is over budget', () => assert.equal(monthStats(sample.expenses,0,'2026-12').ratio,140));
test('removing a release preserves expenses and content without dangling links', () => {
  const next = removeRecord(sample,'releases','r');
  assert.equal(next.releases.length,0);
  assert.equal(next.expenses[0].releaseId,'');
  assert.equal(next.contents[0].releaseId,'');
  assert.equal(sample.expenses[0].releaseId,'r');
});
