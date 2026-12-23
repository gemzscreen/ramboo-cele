// Compound curve: tangent from the point of intersection back to its start.
//   R1, R2  radii of the first and second arc, m;  I1, I2  their central angles, degrees
// Pure function. t1, t2, tangents of the arcs, m;  base, common tangent, m;  T1, T2, long tangents at the start and at the end, m.
export function compoundTangent({ R1, R2, I1, I2 }) {
  if (!([R1, R2, I1, I2].every((x) => Number.isFinite(x) && x > 0) && I1 + I2 < 180)) throw new RangeError('inputs out of range');
  const q = Math.PI / 180; const t1 = R1 * Math.tan((I1 * q) / 2); const t2 = R2 * Math.tan((I2 * q) / 2); const base = t1 + t2; const s = Math.sin((I1 + I2) * q); return { t1, t2, base, T1: t1 + (base * Math.sin(I2 * q)) / s, T2: t2 + (base * Math.sin(I1 * q)) / s };
}
