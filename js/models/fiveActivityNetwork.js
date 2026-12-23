// Critical path of a small network: A first; B and C after A; D after both B and C; E after C only.
// The project ends when D and E are done. A to E are durations in days.
// Pure function. Each activity gets early start and finish, late start and finish, total float.
export function fiveActivityNetwork({ A, B, C, D, E }) {
  const days = { A, B, C, D, E }; if (!Object.values(days).every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('durations must be positive');
  const before = { A: [], B: ['A'], C: ['A'], D: ['B', 'C'], E: ['C'] }; const names = Object.keys(days); const act = {};
  for (const n of names) { const ES = Math.max(0, ...before[n].map((p) => act[p].EF)); act[n] = { ES, EF: ES + days[n] }; }
  const T = Math.max(...names.map((n) => act[n].EF));
  for (const n of [...names].reverse()) { const LF = Math.min(T, ...names.filter((k) => before[k].includes(n)).map((k) => act[k].LS)); const LS = LF - days[n]; Object.assign(act[n], { LF, LS, float: LS - act[n].ES, critical: LS - act[n].ES < 1e-9 }); }
  return { T, act, critical: names.filter((n) => act[n].critical) };
}
