// Heave of the block of sand beside a sheet pile, Terzaghi: block D deep and D/2 wide.
//   H  difference of the water levels, m;  D  depth of the pile in the sand below the pit, m;  m  mean excess head at the bottom of the block, percent of H;  gs  saturated unit weight, kN/m^3;  F  factor of safety wanted;  gf  unit weight of the gravel above water, kN/m^3
// Pure function. U, seepage uplift and W, submerged weight of the block, kN per meter of wall;  FS;  t, thickness of gravel that gives F, m.
export function sheetPileHeave({ H, D, m, gs, F, gf }) {
  if (!([H, D, m, gs, F, gf].every((x) => Number.isFinite(x) && x > 0) && gs > 9.81)) throw new RangeError('inputs out of range');
  const U = (9.81 * (m / 100) * H * D) / 2; const W = ((gs - 9.81) * D * D) / 2; return { U, W, FS: W / U, t: (F * U - W) / ((gf * D) / 2) };
}
