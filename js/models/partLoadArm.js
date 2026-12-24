// Cantilever with a uniform load on the part next to the wall. E = 200 GPa.
//   L  length, a  loaded part, m;  w  kN/m;  I  10^6 mm^4
// Pure function. q, slope at the end of the load and beyond, 0.001 rad;  da, deflection there, dL, at the free end, mm.
export function partLoadArm({ L, a, w, I }) {
  if (!([L, a, w, I].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const EI = 0.2 * I * 1000; const q = (1000 * w * a ** 3) / (6 * EI); const da = (1000 * w * a ** 4) / (8 * EI); return { EI, q, da, dL: da + q * (L - a) };
}
