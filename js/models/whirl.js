// Free whirl (vortex) over the outlet of a wide tank: speed times radius is constant.
//   r1  distance from the axis, m, V1  speed there, m/s, r2  second distance, mm;  d  outlet below the level far away, m
// Pure function. V2, speed at r2, m/s;  dip, fall of the surface from r1 to r2, and core, width of the air core at the outlet, mm.
export function whirl({ r1, V1, r2, d }) {
  if (!([r1, V1, r2, d].every((x) => Number.isFinite(x) && x > 0) && r2 < 1000 * r1)) throw new RangeError('inputs out of range');
  const C = V1 * r1; const V2 = C / (r2 / 1000); return { C, V2, dip: (1000 * (V2 * V2 - V1 * V1)) / 19.62, core: (2000 * C) / Math.sqrt(19.62 * d) };
}
