// Edge beam of a slab floor, slab in compression (NSCP 2015, Table 406.3.2.1).
//   bw  web, hf  slab, d, mm;  sw  clear to the next web, ln  clear span, m;  n bars of db, mm;  fc, fy  MPa
// Pure function. o, part of the slab beside the web, be, effective width, As, mm^2, a, depth of the stress block, mm;  Mu, design strength, kN m (phi = 0.90).
export function edgeBeam({ bw, hf, d, sw, ln, n, db, fc, fy }) {
  if (!([bw, hf, d, sw, ln, n, db, fc, fy].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const o = Math.min(6 * hf, 500 * sw, (1000 * ln) / 12); const be = bw + o; const As = (n * Math.PI * db * db) / 4; const a = (As * fy) / (0.85 * fc * be); if (a > hf) throw new RangeError('stress block below the slab'); return { o, be, As, a, Mu: (0.9 * As * fy * (d - a / 2)) / 1e6 };
}
