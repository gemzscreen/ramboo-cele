// Demand flow rate of a freeway lane in passenger cars.
//   V  vehicles an hour in one direction;  phf  peak hour factor;  N  lanes;  pt  trucks, %;  et  cars for one truck
// Pure function. fhv, heavy vehicle factor;  vp, passenger cars an hour for each lane.
export function laneFlow({ V, phf, N, pt, et }) {
  if (!([V, phf, N, pt, et].every((x) => Number.isFinite(x) && x > 0) && phf <= 1 && et >= 1)) throw new RangeError('inputs out of range');
  const fhv = 1 / (1 + (pt / 100) * (et - 1)); return { fhv, vp: V / (phf * N * fhv) };
}
