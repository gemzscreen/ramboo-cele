// Median of spot speeds in five classes of 10 km/h that start at 40 km/h.
//   f1..f5  vehicles in each class
// Pure function, only for a median inside the third class. N, total;  F, below the class;  median and mean, km/h.
export function groupedMedian({ f1, f2, f3, f4, f5 }) {
  if (!([f1, f2, f3, f4, f5].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const N = f1 + f2 + f3 + f4 + f5; const F = f1 + f2; if (!(F < N / 2 && F + f3 > N / 2)) throw new RangeError('the median is outside the third class');
  return { N, F, median: 60 + (10 * (N / 2 - F)) / f3, mean: (45 * f1 + 55 * f2 + 65 * f3 + 75 * f4 + 85 * f5) / N };
}
