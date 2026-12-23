// Consolidated-undrained triaxial test with pore pressure measured; no cohesion.
//   s3  cell pressure, dd  added axial stress at failure, uf  pore water pressure at failure, kPa
// Pure function. s1, kPa;  phi and phie, friction angles for total and effective stresses, degrees;  Af = uf/dd.
export function undrainedTriaxial({ s3, dd, uf }) {
  if (!([s3, dd, uf].every((x) => Number.isFinite(x) && x > 0) && uf < s3)) throw new RangeError('inputs out of range');
  const s1 = s3 + dd; const deg = 180 / Math.PI; return { s1, phi: deg * Math.asin(dd / (s1 + s3)), phie: deg * Math.asin(dd / (s1 + s3 - 2 * uf)), Af: uf / dd };
}
