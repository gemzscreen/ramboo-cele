// Bridge on equal box pontoons in fresh water; a truck above one pontoon gives it part of its weight.
//   L, b, H  pontoon, m;  G  dead load on a pontoon with its own weight, P  truck, kN;  f  part of the truck on this pontoon, %;  e  freeboard to keep, m
// Pure function. d, draft without the truck, y, extra sinking, m;  Pm, heaviest truck, kN.
export function pontoonBridge({ L, b, H, G, P, f, e }) {
  if (!([L, b, H, G, P, f, e].every((x) => Number.isFinite(x) && x > 0) && f <= 100 && e < H)) throw new RangeError('inputs out of range');
  const k = 9.81 * L * b; return { k, d: G / k, y: (f * P) / (100 * k), Pm: (100 * (k * (H - e) - G)) / f };
}
