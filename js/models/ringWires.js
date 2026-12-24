// Round concrete water tank with wires wound around it; the base of the wall is free to slide.
//   D  inside diameter, H  water, m;  t  wall, w  wire, mm;  c  compression to keep in the concrete, fs  effective stress in the wire, MPa
// Pure function. T, ring pull of the water at the bottom, Pe, prestress, for 1 m of height, kN;  s, spacing of the wires, mm.
export function ringWires({ D, H, t, w, c, fs }) {
  if (!([D, H, t, w, c, fs].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = (9.81 * H * D) / 2; const Pe = T + c * t; const A = (Math.PI * w * w) / 4; return { T, Pe, A, s: (A * fs) / Pe };
}
