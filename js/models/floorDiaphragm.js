// Seismic force on a floor that works as a diaphragm between two end walls, second floor of a building with a roof above it (NSCP 2015, Section 208).
//   F2, F3  storey forces, w2, w3  weights of the second floor and the roof, kN;  Ca  coefficient;  L  between the walls, D  depth of the floor, m. I = 1.0
// Pure function. Fp, force on the floor, kN;  q, shear along a wall, kN/m;  C, chord force, kN.
export function floorDiaphragm({ F2, F3, w2, w3, Ca, L, D }) {
  if (!([F2, F3, w2, w3, Ca, L, D].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Fs = ((F2 + F3) * w2) / (w2 + w3); const lo = 0.5 * Ca * w2; const hi = Ca * w2; const Fp = Math.min(hi, Math.max(lo, Fs)); return { Fs, lo, hi, Fp, q: Fp / (2 * D), M: (Fp * L) / 8, C: (Fp * L) / (8 * D) };
}
