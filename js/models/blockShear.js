// Block shear of an A36 gusset plate with one line of bolts along the pull. Fy = 248, Fu = 400 MPa, Ubs = 1.
//   t  thickness, mm;  n  bolts;  s  pitch, mm;  e  end distance, mm;  g  distance from the bolt line to the side edge, mm;  dh  hole width taken off, mm;  Pu  factored pull, kN
// Pure function. Areas in mm^2;  Rn, nominal and Rd, design strength, kN;  tmin, thickness for the pull Pu, mm.
export function blockShear({ t, n, s, e, g, dh, Pu }) {
  if (!([t, n, s, e, g, dh, Pu].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n) && g > dh / 2 && e > dh / 2 && s > dh)) throw new RangeError('inputs out of range');
  const Agv = t * ((n - 1) * s + e); const Anv = Agv - t * (n - 0.5) * dh; const Ant = t * (g - dh / 2); const rupture = 0.24 * Anv; const yielding = 0.6 * 0.248 * Agv;
  const Rn = Math.min(rupture, yielding) + 0.4 * Ant; const Rd = 0.75 * Rn; return { Agv, Anv, Ant, rupture, yielding, Rn, Rd, tmin: (t * Pu) / Rd };
}
