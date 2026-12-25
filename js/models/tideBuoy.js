// Cylindrical buoy in sea water (1,025 kg/m^3) tied to the bed by a chain that becomes tight as the tide rises.
//   D  diameter, H  height, t  rise after the chain is tight, m;  m  mass, kg;  T  safe pull of the chain, kN
// Pure function. a, section, m^2;  k, added buoyancy for 1 m, kN;  d, draft with a loose chain, m;  P, pull after the rise t, kN;  x, rise at the safe pull, m.
export function tideBuoy({ D, H, m, t, T }) {
  if (!([D, H, m, t, T].every((x) => Number.isFinite(x) && x > 0) && (4 * m) / (1025 * Math.PI * D * D) < H)) throw new RangeError('inputs out of range');
  const a = (Math.PI * D * D) / 4; const k = 1.025 * 9.81 * a; const d = m / (1025 * a); return { a, k, d, P: k * t, x: T / k };
}
