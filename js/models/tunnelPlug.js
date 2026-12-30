// Concrete plug in a round tunnel under water pressure.
//   D  diameter, H  water level above the axis, m;  t  allowed shear stress between plug and rock, MPa
// Pure function. F, push on the plug, kN;  e, its line of action below the axis, mm;  L, length of the plug, m;  p, pressure at the axis, kPa.
export function tunnelPlug({ D, H, t }) {
  if (!([D, H, t].every((x) => Number.isFinite(x) && x > 0) && H > D / 2)) throw new RangeError('inputs out of range');
  const p = 9.81 * H; const F = (p * Math.PI * D * D) / 4; return { p, F, e: (1000 * D * D) / (16 * H), L: F / (Math.PI * D * 1000 * t) };
}
