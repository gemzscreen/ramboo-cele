// Five-activity network, against the lengths of its three paths.
import { fiveActivityNetwork } from '../../js/models/fiveActivityNetwork.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-9) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  // Hand-solved: 3, 4, 6, 5, 7: paths ABD 12, ACD 14, ACE 16. T = 16; critical A, C, E; floats B 4, D 2.
  const h = fiveActivityNetwork({ A: 3, B: 4, C: 6, D: 5, E: 7 });
  near(h.T, 16, 'T'); near(h.act.B.float, 4, 'float B'); near(h.act.D.float, 2, 'float D'); if (h.critical.join('') !== 'ACE') failures.push(`critical ${h.critical.join('')}`);
  for (let i = 0; i < runs; i++) {
    const v = {}; for (const n of 'ABCDE') v[n] = 1 + Math.floor(12 * rng());
    const paths = ['ABD', 'ACD', 'ACE']; const len = (p) => [...p].reduce((s, n) => s + v[n], 0); const r = fiveActivityNetwork(v); const T = Math.max(...paths.map(len));
    near(r.T, T, 'longest path'); for (const n of 'ABCDE') near(r.act[n].float, T - Math.max(...paths.filter((p) => p.includes(n)).map(len)), `float ${n}`);
  }
  let threw = false; try { fiveActivityNetwork({ A: 0, B: 1, C: 1, D: 1, E: 1 }); } catch { threw = true; } if (!threw) failures.push('accepts no duration');
  return failures;
}
