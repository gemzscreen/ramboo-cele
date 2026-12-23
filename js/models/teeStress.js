// T section in bending, elastic, with the flange at the top and in compression.
//   bf, tf  flange width and thickness, bw  web width, h  whole depth, mm;  M  kN.m
// Pure function. A, mm^2;  yt, centroid below the top, yb, above the bottom, mm;  I, mm^4;  top, bottom, stresses, MPa;  plain, stress of the web alone as a rectangle of the same depth, MPa.
export function teeStress({ bf, tf, bw, h, M }) {
  if (!([bf, tf, bw, h].every((x) => Number.isFinite(x) && x > 0) && M >= 0 && tf < h && bw <= bf)) throw new RangeError('inputs out of range');
  const web = h - tf; const A = bf * tf + bw * web; const yt = (bf * tf * (tf / 2) + bw * web * (tf + web / 2)) / A; const yb = h - yt;
  const I = (bf * tf ** 3) / 12 + bf * tf * (yt - tf / 2) ** 2 + (bw * web ** 3) / 12 + bw * web * (tf + web / 2 - yt) ** 2; return { A, yt, yb, I, top: (1e6 * M * yt) / I, bottom: (1e6 * M * yb) / I, plain: (6e6 * M) / (bw * h * h) };
}
