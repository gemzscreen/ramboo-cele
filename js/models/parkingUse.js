// Parking lot over a study period.
//   N  spaces, n  vehicles counted, t  mean time parked, h, T  length of the study, h
// Pure function. occ, mean occupancy, percent;  turn, vehicles for each space;  cars, mean number parked.
export function parkingUse({ N, n, t, T }) {
  if (!([N, n, t, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { occ: (100 * n * t) / (N * T), turn: n / N, cars: (n * t) / T };
}
