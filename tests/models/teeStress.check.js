// Stage 3 checks for js/models/teeStress.js.
import { teeStress } from '../../js/models/teeStress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200x40 on 40x200, 10 kN.m: yt = (8000(20) + 8000(140))/16000 = 80; I = 1066666.7 + 28800000 + 26666666.7 + 28800000 = 85333333; 9.375; 18.75
  const h = teeStress({ bf: 200, tf: 40, bw: 40, h: 240, M: 10 });
  near(h.yt, 80, 'yt', 1e-05); near(h.I, 85333333.333, 'I', 1e-05); near(h.top, 9.375, 'top', 1e-05); near(h.bottom, 18.75, 'bottom', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { bf: u(160, 400), tf: u(20, 100), bw: u(30, 150), h: u(150, 400), M: u(5, 80) }; let r; try { r = teeStress(v); } catch { continue; }
    const N = 6000; let F = 0; let M = 0; for (let j = 0; j < N; j++) { const y = ((j + 0.5) * v.h) / N; const s = r.top * (1 - y / r.yt); const a = ((y < v.tf ? v.bf : v.bw) * v.h) / N; F += s * a; M += s * a * (r.yt - y); } near(1e6 + F, 1e6, 'no net force', 2e-3); near(M / 1e6, v.M, 'moment of the stresses', 2e-3);
  }
  for (const bad of [{ bf: 200, tf: 240, bw: 40, h: 240, M: 10 }]) { let threw = false; try { teeStress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
