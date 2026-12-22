// Shear design of a rectangular beam with two-legged vertical stirrups.
//   b, d  width and effective depth (mm)   fc  concrete strength (MPa)   fyt  stirrup yield (MPa)
//   ds  stirrup diameter (mm)   Vu  factored shear (kN)
// Pure function. Vc = 0.17 sqrt(fc) b d, phi = 0.75; NSCP 2015 Sections 422.5 and 409.7.6.2.2.
export function stirrupDesign({ b, d, fc, fyt, ds, Vu }) {
  if (![b, d, fc, fyt, ds, Vu].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const root = Math.sqrt(fc) * b * d / 1000;
  const Vc = 0.17 * root; const Vs = Vu / 0.75 - Vc;
  if (Vs <= 0) throw new RangeError('concrete alone carries the shear');
  const Av = 2 * (Math.PI / 4) * ds * ds;
  const limit = 0.33 * root; const smax = Vs <= limit ? Math.min(d / 2, 600) : Math.min(d / 4, 300);
  const sMinSteel = (Av * fyt) / (Math.max(0.062 * Math.sqrt(fc), 0.35) * b);
  return { Vc, phiVc: 0.75 * Vc, Vs, VsMax: 0.66 * root, limit, Av, s: (Av * fyt * d) / (Vs * 1000), smax, sMinSteel };
}
