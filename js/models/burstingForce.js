// Splitting force behind the anchor of a post-tensioned beam, level tendon (NSCP 2015, Section 425.9.4).
//   Pj  jacking force, kN;  H  depth of the beam, ha  height of the anchor plate, e  distance of the tendon from the centroid, mm;  fy  MPa
// Pure function. Pu, with the factor 1.2, T, splitting force, kN;  d, its distance from the plate, mm;  As, stirrups, mm^2, phi = 0.85.
export function burstingForce({ Pj, H, ha, e, fy }) {
  if (!([Pj, H, ha, fy].every((x) => Number.isFinite(x) && x > 0) && e >= 0 && ha < H && 2 * e + ha <= H)) throw new RangeError('inputs out of range');
  const Pu = 1.2 * Pj; const T = 0.25 * Pu * (1 - ha / H); return { Pu, T, d: 0.5 * (H - 2 * e), As: (1000 * T) / (0.85 * fy) };
}
