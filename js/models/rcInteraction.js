// Tied rectangular column with equal steel at two faces: one point of its
// interaction diagram, from the depth of the neutral axis (strain compatibility).
// NSCP 2015: strain 0.003 in the concrete, stress block 0.85 f'c by beta1 c
// (Section 422.2), phi from 0.65 to 0.90 (Table 421.2.2), and a limit of
// 0.80 phi Po for ties (Table 422.4.2.1).
//   b, h  section, mm;  As  total steel, mm^2;  dc  cover to the bars' centres, mm
//   fc, fy  MPa;  c  neutral axis depth from the compression face, mm
// Pure function. Forces in kN, moments in kN.m about mid-depth.
import { beta1 } from './rcBeamSingly.js';

const ES = 200000;
export function rcInteraction({ b, h, As, dc, fc, fy, c }) {
  if (![b, h, As, dc, fc, fy, c].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('all inputs must be positive');
  if (!(dc < h / 2)) throw new RangeError('the bars must lie on both sides of mid-depth');
  const a = Math.min(beta1(fc) * c, h);
  const bar = (d) => {
    const strain = (0.003 * (c - d)) / c; // compression positive
    const fs = Math.max(-fy, Math.min(fy, ES * strain));
    return { strain, fs, F: ((As / 2) * (fs - (a >= d ? 0.85 * fc : 0))) / 1000 };
  };
  const near = bar(dc); const far = bar(h - dc);
  const Cc = (0.85 * fc * a * b) / 1000;
  const Pn = Cc + near.F + far.F;
  const Mn = (Cc * (h - a) / 2 + (near.F - far.F) * (h / 2 - dc)) / 1000;
  const epsT = -far.strain; const ey = fy / ES;
  const phi = epsT <= ey ? 0.65 : epsT >= 0.005 ? 0.9 : 0.65 + (0.25 * (epsT - ey)) / (0.005 - ey);
  const Po = (0.85 * fc * (b * h - As) + fy * As) / 1000;
  const cap = 0.65 * 0.8 * Po;
  return { a, Cc, near, far, Pn, Mn, epsT, phi, Po, cap, phiPn: Math.min(phi * Pn, cap), phiMn: phi * Mn, capped: phi * Pn > cap, cBalanced: ((h - dc) * 0.003) / (0.003 + ey) };
}
