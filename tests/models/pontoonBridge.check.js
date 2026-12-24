// Stage 3 checks for js/models/pontoonBridge.js.
import { pontoonBridge } from '../../js/models/pontoonBridge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 x 2 x 1 m, 60 kN, truck 100 kN, half, 0.2 m: 156.96 kN/m; 0.3822630; 0.3185525; (125.568 - 60)/0.5 = 131.136 kN
  const h = pontoonBridge({ L: 8, b: 2, H: 1, G: 60, P: 100, f: 50, e: 0.2 });
  near(h.d, 0.382262996941896, 'd', 1e-05); near(h.y, 0.31855249745158, 'y', 1e-05); near(h.Pm, 131.136, 'Pm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 12), b: u(1.5, 3), H: u(0.8, 1.6), G: u(30, 120), P: u(50, 250), f: u(40, 70), e: u(0.15, 0.4) }; let r; try { r = pontoonBridge(v); } catch { continue; }
    const m = pontoonBridge({ ...v, P: Math.max(r.Pm, 1) }); if (r.Pm > 1) near(m.d + m.y, v.H - v.e, 'draft with the heaviest truck');
  }
  for (const bad of [{ L: 8, b: 2, H: 1, G: 60, P: 100, f: 50, e: 1.2 }]) { let threw = false; try { pontoonBridge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
