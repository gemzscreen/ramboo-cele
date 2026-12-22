// Simply supported compact W shape, compression flange braced all along, LRFD.
//   L  span (m)   Z  plastic modulus (10^3 mm3)   Ix  moment of inertia (10^6 mm4)
//   wL  service live load (kN/m)   Fy  yield stress (MPa)   E  200 000 MPa
// Pure function. Mn = Mp = Fy Zx, phi = 0.90, NSCP 2015 Section 506.2.
export function bracedSteelBeam({ L, Z, Ix, wL, Fy }) {
  if (![L, Z, Ix, wL, Fy].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const Mp = (Fy * Z) / 1000; const phiMn = 0.9 * Mp;
  return { Mp, phiMn, wu: (8 * phiMn) / L ** 2, defl: (5 * wL * (L * 1000) ** 4) / (384 * 200000 * Ix * 1e6), MuL: (wL * L * L) / 8 };
}
