// Stage 3 checks for js/models/bubbleWindow.js.
import { bubbleWindow } from '../../js/models/bubbleWindow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: D 2, h 1.5: H = 10.05(1.5) pi, U = 10.05(2 pi/3); tan = 4/9
  const h = bubbleWindow({ D: 2, h: 1.5 });
  near(h.H, 47.359509252866125, 'H', 1e-05); near(h.U, 21.048670779051616, 'U', 1e-05); near(h.q, 23.962488974578182, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.5, 2), h: u(1.2, 6) }; let r; try { r = bubbleWindow(v); } catch { continue; }
    let [X, Z] = [0, 0]; const [n, rad] = [300, v.D / 2]; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = ((i + 0.5) * Math.PI) / n; const b = ((j + 0.5) * Math.PI) / n; const p = 10.05 * (v.h - rad * Math.cos(a)); const dA = rad * rad * Math.sin(a) * (Math.PI / n) ** 2; X += p * Math.sin(a) * Math.sin(b) * dA; Z -= p * Math.cos(a) * dA; } near(X, r.H, 'sum of pressures, level', 1e-3); near(Z, r.U, 'sum of pressures, up', 1e-3);
  }
  for (const bad of [{ D: 2, h: 1 }]) { let threw = false; try { bubbleWindow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
