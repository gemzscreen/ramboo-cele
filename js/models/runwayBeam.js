// Simple beam under two equal crane wheels that also push sideways; the top flange alone takes the side force.
//   L  span, s  wheels apart, m;  P  wheel, H  side force of a wheel, kN;  Sx, Sy  10^3 mm^3
// Pure function. M, largest vertical moment, Mh, side moment at the same place, kN m;  V, largest shear, kN;  f, stress at the edge of the top flange, MPa.
export function runwayBeam({ L, s, P, H, Sx, Sy }) {
  if (!([L, s, P, H, Sx, Sy].every((x) => Number.isFinite(x) && x > 0) && s < 0.58 * L)) throw new RangeError('inputs out of range');
  const M = (P * (L - s / 2) ** 2) / (2 * L); const Mh = (M * H) / P; return { M, Mh, V: P * (2 - s / L), fx: (1000 * M) / Sx, fy: (2000 * Mh) / Sy, f: (1000 * M) / Sx + (2000 * Mh) / Sy };
}
