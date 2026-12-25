// Stage 3 checks for js/models/prestressedTie.js.
import { prestressedTie } from '../../js/models/prestressedTie.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1400 kN: 400/160; 1400 + 320; 2604/1720
  const h = prestressedTie({ n: 10, s: 1000, a: 400, N: 1000, f: 2 });
  near(h.c, 2.5, 'c', 1e-05); near(h.K, 1720, 'K', 1e-05); near(h.q, 1.5139534884, 'q', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { n: u(4, 20), s: u(900, 1200), a: u(150, 500), N: u(50, 400), f: u(1, 4) }; let r; try { r = prestressedTie(v); } catch { continue; }
    used++;
    near(((r.K - v.N) * 1000) / (v.a * v.a), r.c + v.f, 'from the load to the crack');
    near((r.q * r.K) / v.n, 260.4, 'one strand');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ n: 4, s: 1000, a: 300, N: 600, f: 2 }]) { let threw = false; try { prestressedTie(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
