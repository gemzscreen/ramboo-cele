// Stage 3 checks for js/models/flushTank.js.
import { flushTank } from '../../js/models/flushTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: first flow 0.6(0.0019634954)(sqrt(19.62(0.25)) = 2.2147235) = 2.609160 L/s; 6 L at 6 L/min need 60 s after the flapper shuts, at 150 mm.
  const h = flushTank({ t: 0, V: 6, q: 6 }); near(h.peak, 2.609160, 'peak', 1e-5); near(h.ready - h.td, 60, 'refill'); near(h.shut, 150, 'shut');
  for (let i = 0; i < Math.min(runs, 200); i++) {
    const v = { V: u(3, 9), q: u(2, 12) }; const { td } = flushTank({ ...v, t: 0 }); let y = 0.25; const N = 4000; const f = (z) => (v.q / 60000 - 0.6 * 0.0019634954 * Math.sqrt(19.62 * z)) / 0.06; for (let j = 0; j < N; j++) { const m = y + (f(y) * td) / N / 2; y += (f(m) * td) / N; }
    near(1000 * y, 250 - v.V / 0.06, 'step by step', 1e-5); const s = flushTank({ ...v, t: u(0, 90) }); if (s.y > 250 + 1e-6 || s.y < s.shut - 1e-6) failures.push('level out of the tank'); near(flushTank({ ...v, t: td * 0.5 }).used, 0.06 * (250 - flushTank({ ...v, t: td * 0.5 }).y) + (v.q / 60) * td * 0.5, 'water sent', 1e-5);
  }
  for (const bad of [{ t: 0, V: 0, q: 6 }]) { let threw = false; try { flushTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
