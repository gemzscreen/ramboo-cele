// Shared by the Live Figure definitions.
import { formatSig } from '../engine/format.js';

export const n3 = (x) => formatSig(Math.abs(x) < 0.005 ? 0 : x, 3);
export const range = (label, min, max, step, unit) => ({ label, min, max, step, unit });
