// Stage 3 checks for js/models/basinSiphon.js.
import { basinSiphon } from '../../js/models/basinSiphon.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand with a vent: k = 0.5(8.0424772e-4)(4.4294469)/0.16 = 0.01113237; (0.6324555 - 0.5)/k = 11.898237 s. First flow 0.5(8.0424772e-4)(4.4294469)(0.6324555) = 1.126522 L/s
  const h = basinSiphon({ t: 0, h: 400, vent: 1, H: 50 }); near(h.te, 11.898237, 'te', 1e-5); near(h.Q, 1.126522, 'Q', 1e-5); near(h.left, 50, 'vented'); near(basinSiphon({ t: 20, h: 40, vent: 0, H: 50 }).seal, 30, 'partly pulled');
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { h: u(0, 1000), vent: rng() < 0.5 ? 0 : 1, H: u(50, 100) }; const te = basinSiphon({ ...v, t: 0 }).te; let sum = 0; for (let j = 0; j < 200; j++) sum += (basinSiphon({ ...v, t: ((j + 0.5) * te) / 200 }).Q * te) / 200; near(sum, 12, 'the whole basin', 1e-4);
  }
  for (const bad of [{ t: 0, h: 40, vent: 0, H: 0 }]) { let threw = false; try { basinSiphon(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
