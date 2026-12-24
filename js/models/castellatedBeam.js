// Castellated beam: an I-section cut in a zigzag at 60 degrees and welded again, higher by one cut.
//   d  first depth, bf  flange width, tf  its thickness, tw  web, a  height of the cut, e  straight part of the cut, mm;  M  kN m, V  kN at a hole
// Pure function. I, at the middle of a hole, 10^6 mm^4;  s, bending stress there, tau, shear stress in the weld of the web, MPa.
export function castellatedBeam({ d, bf, tf, tw, a, e, M, V }) {
  if (!([d, bf, tf, tw, a, e, M, V].every((x) => Number.isFinite(x) && x > 0) && a < d - 2 * tf && tw < bf)) throw new RangeError('inputs out of range');
  const dg = d + a; const I = (bf * dg ** 3 - (bf - tw) * (dg - 2 * tf) ** 3 - tw * (2 * a) ** 3) / 12e6; const st = dg / 2 - a - tf; const yc = (bf * tf * (tf / 2) + tw * st * (tf + st / 2)) / (bf * tf + tw * st); const z = dg - 2 * yc; const p = 2 * (e + a / Math.sqrt(3)); return { dg, I, st, yc, z, p, s: (M * dg) / 2 / I, H: (V * p) / z, tau: (1000 * V * p) / (z * e * tw) };
}
