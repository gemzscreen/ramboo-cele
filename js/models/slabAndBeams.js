// Concrete of a floor with beams in both directions, without counting any part twice.
//   L, W  outside of the floor, m;  t  slab, b, h  width and whole depth of the beams, mm;  n  beams along L, k  beams along W
// Pure function. Vs, slab;  l, net length of the beams, m;  Vb, beams below the slab;  V, all, m^3.
export function slabAndBeams({ L, W, t, b, h, n, k }) {
  if (!([L, W, t, b, h, n, k].every((x) => Number.isFinite(x) && x > 0) && h > t)) throw new RangeError('inputs out of range');
  const Vs = (L * W * t) / 1000; const l = n * L + k * W - (n * k * b) / 1000; const Vb = (l * b * (h - t)) / 1e6; return { Vs, l, Vb, V: Vs + Vb };
}
