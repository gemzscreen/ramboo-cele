// Round steel pipe with a slot at its end, welded to a plate through the middle (NSCP 2015, Sections 504.2 and 504.3).
//   D  pipe, t  wall, s  width of the slot, L  length of each weld, mm, D to 1.3D;  Fy, Fu  MPa
// Pure function. Ag, An, Ae, mm^2;  U;  P1, yielding, P2, rupture, P, design tensile strength, kN.
export function slotPipe({ D, t, s, L, Fy, Fu }) {
  if (!([D, t, s, L, Fy, Fu].every((x) => Number.isFinite(x) && x > 0) && 2 * t < D && L >= D && L < 1.3 * D)) throw new RangeError('inputs out of range');
  const Ag = Math.PI * t * (D - t); const An = Ag - 2 * s * t; const U = 1 - D / Math.PI / L; const Ae = U * An; const P1 = (0.9 * Fy * Ag) / 1000; const P2 = (0.75 * Fu * Ae) / 1000; return { Ag, An, U, Ae, P1, P2, P: Math.min(P1, P2) };
}
