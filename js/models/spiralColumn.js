// Round spiral column with an axial load. Cover 40 mm to the spiral, all steel 420 MPa.
//   D  diameter, mm;  n, db  number and diameter of the bars;  ds  diameter of the spiral bar, mm;  fc  MPa
// Pure function. P, largest design axial strength, kN;  rho, least volumetric ratio of spiral;  s, largest pitch for that ratio, center to center, mm.
export function spiralColumn({ D, n, db, ds, fc }) {
  if (!([D, n, db, ds, fc].every((x) => Number.isFinite(x) && x > 0) && D > 100)) throw new RangeError('inputs out of range');
  const Ag = (Math.PI * D * D) / 4; const Dc = D - 80; const Ach = (Math.PI * Dc * Dc) / 4; const Ast = (n * Math.PI * db * db) / 4; const Asp = (Math.PI * ds * ds) / 4; const rho = (0.45 * (Ag / Ach - 1) * fc) / 420;
  return { Ag, Dc, Ach, Ast, Asp, P: (0.75 * 0.85 * (0.85 * fc * (Ag - Ast) + 420 * Ast)) / 1000, rho, s: (4 * Asp * (Dc - ds)) / (Dc * Dc * rho) };
}
