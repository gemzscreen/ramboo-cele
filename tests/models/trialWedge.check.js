// Stage 3 checks for js/models/trialWedge.js.
import { trialWedge } from '../../js/models/trialWedge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 18, 30, 20, 60 deg: run 3.4641016; W 187.06149; P = W(0.5)/cos 10 = 94.973658; R = W(0.93969262)/0.98480775 = 178.49203
  const h = trialWedge({ H: 6, g: 18, phi: 30, d: 20, th: 60 });
  near(h.W, 187.06149, 'W', 2e-6); near(h.P, 94.973658, 'P', 2e-6); near(h.R, 178.49203, 'R', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 9), g: u(15, 20), phi: u(26, 40), d: u(0, 20), th: u(50, 68) }; let r; try { r = trialWedge(v); } catch { continue; }
    // The three forces are in balance, and no plane gives more than Coulomb's thrust.
    const q = Math.PI / 180; near(r.P * Math.cos(v.d * q), r.R * Math.sin((v.th - v.phi) * q), 'level forces'); near(r.P * Math.sin(v.d * q) + r.R * Math.cos((v.th - v.phi) * q), r.W, 'upright forces'); let m = 0; for (let t = v.phi + 0.05; t < 89; t += 0.05) m = Math.max(m, trialWedge({ ...v, th: t }).P); near(m, r.best, 'largest thrust', 1e-5);
  }
  for (const bad of [{ H: 6, g: 18, phi: 30, d: 20, th: 25 }]) { let threw = false; try { trialWedge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
