const assert = require('node:assert/strict');
const {
  initial,
  byAge,
  routine,
  importBatch,
  logEntry,
  valid,
  catalog,
} = require('../.test-build/model');
const { week, shift, fromKey, dayKey } = require('../.test-build/calendar');
const state = initial();
const list = catalog(state);
assert.equal(list.length, 12);
assert.ok(list.every(valid));
assert.equal(new Set(list.map((a) => a.id)).size, list.length);
assert.deepEqual(week('2027-01-01'), [
  '2026-12-28',
  '2026-12-29',
  '2026-12-30',
  '2026-12-31',
  '2027-01-01',
  '2027-01-02',
  '2027-01-03',
]);
assert.equal(shift('2028-02-28', 1), '2028-02-29');
for (let age = 0; age <= 18; age++) {
  state.profile.age = age;
  for (let i = 0; i < 366; i++) {
    const date = shift('2026-12-25', i);
    assert.equal(dayKey(fromKey(date)), date);
    const choices = routine(state, date);
    assert.ok(choices.length >= 1 && choices.length <= 3);
    assert.equal(new Set(choices.map((a) => a.id)).size, choices.length);
    assert.ok(choices.every((a) => a.min <= age && a.max >= age));
  }
}
state.profile.age = 7;
state.schedules['7:3'] = ['livro', 'nao-existe', 'gestos', 'som'];
assert.deepEqual(
  routine(state, '2026-12-23').map((a) => a.id),
  ['livro', 'som'],
);
assert.equal(
  byAge(state).some((a) => a.id === 'gestos'),
  false,
);
const completed = logEntry(
  logEntry(state, list[0], '2026-12-23', 'Curtiu'),
  list[0],
  '2026-12-23',
  'Só observou',
);
assert.equal(completed.history.length, 1);
assert.equal(completed.history[0].feeling, 'Só observou');
const batch = importBatch(JSON.stringify(list));
assert.equal(batch.length, 12);
assert.ok(batch.every((a, i) => a.id !== list[i].id));
assert.throws(() => importBatch(JSON.stringify([list[0], { ...list[1], min: 17, max: 14 }])));
assert.throws(() => importBatch(JSON.stringify(Array(101).fill(list[0]))));
assert.throws(() => importBatch(JSON.stringify([{ ...list[0], video: 'file:///no.mp4' }])));
assert.equal(byAge({ ...state, drafts: batch }).length, byAge(state).length);
const focus = { ...state, focus: { start: '2026-12-31', age: 7, ids: ['som', 'livro'] } };
for (const day of ['2026-12-31', '2027-01-01'])
  assert.deepEqual(
    routine(focus, day).map((a) => a.id),
    ['som', 'livro'],
  );
assert.deepEqual(routine(focus, '2027-01-02'), routine(state, '2027-01-02'));
assert.deepEqual(
  routine({ ...focus, profile: { ...focus.profile, age: 17 } }, '2027-01-01'),
  routine({ ...state, profile: { ...state.profile, age: 17 } }, '2027-01-01'),
);
assert.equal(
  logEntry(state, list[0], '2026-12-23', '', '  Observação  ').history[0].note,
  'Observação',
);
console.log('OK: 19 idades x 366 dias, calendário, módulos, programação, registros e lotes.');
