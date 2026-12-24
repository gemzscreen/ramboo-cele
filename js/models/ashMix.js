// Concrete with fly ash that counts as part of its mass of cement.
//   c  cement, f  fly ash, kg/m^3;  k  factor of the ash;  r  allowed ratio of water to (cement + k ash)
// Pure function. w, water that may be used, kg/m^3;  c0, cement for the same ratio and water with no ash, kg/m^3.
export function ashMix({ c, f, k, r }) {
  if (!([c, f, k, r].every((x) => Number.isFinite(x) && x > 0) && k <= 1)) throw new RangeError('inputs out of range');
  const b = c + k * f; return { b, w: r * b, plain: (r * b) / (c + f) };
}
