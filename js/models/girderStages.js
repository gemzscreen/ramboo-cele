// Prestressed I girder of a bridge at midspan, in the yard and under traffic. Section 1143 mm deep: A = 361,000 mm², I = 52.19·10⁹ mm⁴, centroid 515 mm above the bottom; own weight 8.66 kN/m. Compression is positive.
//   P  force right after the strands are cut, kN;  e  strands below the centroid, mm;  w  load added later (deck, asphalt, traffic), kN/m;  loss  part of P lost in time, percent;  L  span, m
// Pure function. b1, t1, bottom and top in the yard;  b2, t2, under full load, MPa;  Mg, Mw, moments of the girder and of the added load, kN.m;  Pe, force left, kN.
export function girderStages({ P, e, w, loss, L }) {
  if (!([P, L].every((x) => Number.isFinite(x) && x > 0) && e >= 0 && w >= 0 && loss >= 0 && loss < 100)) throw new RangeError('inputs out of range');
  const A = 361000; const I = 52.19e9; const yb = 515; const yt = 628; const Mg = (8.664 * L * L) / 8; const Mw = (w * L * L) / 8; const Pe = P * (1 - loss / 100);
  const face = (F, M, y) => (1000 * F) / A + ((1000 * F * e - 1e6 * M) * y) / I; return { b1: face(P, Mg, yb), t1: face(P, Mg, -yt), b2: face(Pe, Mg + Mw, yb), t2: face(Pe, Mg + Mw, -yt), Mg, Mw, Pe };
}
