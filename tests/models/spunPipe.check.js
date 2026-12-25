// Stage 3 checks for js/models/spunPipe.js.
import { spunPipe } from '../../js/models/spunPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: (10 pi)^2(0.3)/9.81; 1.2(986.9604)(0.05); x 0.3/10
  const h = spunPipe({ D: 600, t: 100, n: 300, s: 10 });
  near(h.a, 30.18227669, 'a', 1e-05); near(h.p, 59.21762641, 'p', 1e-05); near(h.f, 1.776528792, 'f', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { D: u(300, 1500), t: u(20, 140), n: u(100, 1000), s: u(3, 20) }; let r; try { r = spunPipe(v); } catch { continue; }
    used++;
    { let p = 0; const N = 400; for (let j = 0; j < N; j++) { const x = v.D / 2000 - (v.t / 1000) * (1 - (j + 0.5) / N); p += (2.4 * r.w * r.w * x * v.t) / 1000 / N; } near(r.p, p, 'sum of thin layers'); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ D: 100, t: 60, n: 500, s: 8 }]) { let threw = false; try { spunPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
