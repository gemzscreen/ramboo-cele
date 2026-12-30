// Long tank whose walls are held only by two rows of rods.
//   H  water depth, l, u  heights of the lower and the upper rods above the floor, s  distance of the rods along the wall, m;  f  allowed stress, MPa
// Pure function. F, push of the water for one pair of rods, A, pull in a lower rod, B, in an upper rod, kN;  d, diameter of a lower rod, mm.
export function tankRods({ H, l, u, s, f }) {
  if (!([H, l, u, s, f].every((x) => Number.isFinite(x) && x > 0) && l < u && u <= H)) throw new RangeError('inputs out of range');
  const F = (9.81 * H * H * s) / 2; const B = (F * (H / 3 - l)) / (u - l); if (B < 0) throw new RangeError('upper rods pushed'); const A = F - B; if (A <= 0) throw new RangeError('lower rods pushed'); return { F, A, B, d: Math.sqrt((4000 * A) / (Math.PI * f)) };
}
