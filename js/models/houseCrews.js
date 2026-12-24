// Repeated houses finished at a steady rate: number of equal crews for one activity (line of balance).
//   r  houses a week;  D  worker-days of the activity in a house;  c  workers in a crew;  w  working days a week
// Pure function. t, days of a crew on a house;  need, crews before rounding;  N, whole crews;  rate, houses a week with N crews.
export function houseCrews({ r, D, c, w }) {
  if (!([r, D, c, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const t = D / c; const need = (r * t) / w; const N = Math.ceil(need - 1e-9); return { t, need, N, rate: (N * w) / t };
}
