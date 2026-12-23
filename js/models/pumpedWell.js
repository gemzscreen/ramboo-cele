// Steady flow to a well 0.3 m in diameter that goes to the bottom of an unconfined aquifer (Dupuit). No drawdown beyond R.
//   H  water in the aquifer, hw  water kept in the well, m;  K  permeability, m/day;  R  reach of the pumping, m
// Pure function. Q, L/s;  s, drawdown in the well, m;  h(x), water depth x m from the axis;  most, flow with an empty well, L/s;  share, percent of it.
export function pumpedWell({ H, hw, K, R }) {
  if (!([H, K, R].every((x) => Number.isFinite(x) && x > 0) && hw >= 0 && hw <= H && R > 1)) throw new RangeError('inputs out of range');
  const f = Math.log(R / 0.15); const flow = (z) => (Math.PI * K * (H * H - z * z)) / f / 86.4; const h = (x) => (x >= R ? H : x <= 0.15 ? hw : Math.sqrt(hw * hw + ((H * H - hw * hw) * Math.log(x / 0.15)) / f)); return { Q: flow(hw), s: H - hw, h, most: flow(0), share: 100 * (1 - (hw / H) ** 2) };
}
