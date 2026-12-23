// Stage 3 checks for js/models/teeSteel.js.
import { teeSteel } from '../../js/models/teeSteel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 909.585 kN.m, flange 800 by 100, web 300, d 550, 25 MPa: 765; 531.25 in the overhangs, 479.4 in the web: a = 160; 2082500/420 = 4958.33333
  const h = teeSteel({ Mu: 909.585, bf: 800, hf: 100, bw: 300, d: 550, fc: 25 });
  near(h.Mf, 765, 'Mf', 1e-6); near(h.a, 160, 'a', 1e-6); near(h.As, 4958.333333, 'As', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { Mu: u(760, 900), bf: u(700, 800), hf: u(90, 100), bw: u(300, 350), d: u(530, 550), fc: u(24, 25) }; let r; try { r = teeSteel(v); } catch { continue; }
    const C = 0.85 * v.fc * (v.bf * v.hf + v.bw * (r.a - v.hf)); near(C, 420 * r.As, 'push equals pull'); near(0.9 * 0.85 * v.fc * (v.bf * v.hf * (v.d - v.hf / 2) + v.bw * (r.a - v.hf) * (v.d - (r.a + v.hf) / 2)) / 1e6, v.Mu, 'flange and stem');
  }
  for (const bad of [{ Mu: 700, bf: 800, hf: 100, bw: 300, d: 550, fc: 25 }]) { let threw = false; try { teeSteel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
