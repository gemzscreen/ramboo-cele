// Inclining test of a box-shaped barge in fresh water: a known weight is moved across the deck.
//   B, L, d  width, length, draft, m;  w  weight moved, kN;  x  distance, m;  q  heel read, degrees;  q2  heel wanted, degrees
// Pure function. W, displacement, kN;  GM, KG, m;  x2, distance for the heel wanted, m.
export function incliningTest({ B, L, d, w, x, q, q2 }) {
  if (!([B, L, d, w, x, q, q2].every((x) => Number.isFinite(x) && x > 0) && q < 20 && q2 < 20)) throw new RangeError('inputs out of range');
  const f = Math.PI / 180; const W = 9.81 * B * L * d; const GM = (w * x) / (W * Math.tan(q * f)); const BM = (B * B) / (12 * d); return { W, GM, BM, KG: d / 2 + BM - GM, x2: (W * GM * Math.tan(q2 * f)) / w };
}
