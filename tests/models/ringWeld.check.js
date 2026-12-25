// Stage 3 checks for js/models/ringWeld.js.
import { ringWeld } from '../../js/models/ringWeld.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000/pi; 50/pi; 1001.249/pi/70.7
  const h = ringWeld({ D: 200, P: 10, e: 1000, q: 100 });
  near(h.f, 318.3098861837907, 'f', 1e-05); near(h.g, 15.915494309189533, 'g', 1e-05); near(h.t, 4.507877, 't', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { D: u(80, 300), P: u(2, 60), e: u(200, 1200), q: u(80, 200) }; let r; try { r = ringWeld(v); } catch { continue; }
    used++;
    { let I = 0; let c = 0; const N = 720; for (let j = 0; j < N; j++) { const y = (v.D / 2) * Math.sin((2 * Math.PI * (j + 0.5)) / N); I += (y * y * Math.PI * v.D) / N; c += (Math.PI * v.D) / N; } near((1000 * v.P * v.e * v.D) / (2 * I), r.f, 'sum around the ring'); near((1000 * v.P) / c, r.g, 'length of the ring'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ D: 0, P: 14, e: 600, q: 145 }]) { let threw = false; try { ringWeld(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
