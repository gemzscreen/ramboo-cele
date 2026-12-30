// PSAD-SOM-KEYSHAFT-001 — pulley held on its shaft by a key: force on the key, shear stress, bearing stress.
// Situation. Original scenario and wording (ROADMAP §3).
import { keyedShaft } from '../../../js/models/keyedShaft.js';
import { figKeyShaft } from '../../../js/figures/trussesAndKeys.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-KEYSHAFT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.torsion',
  archetype: 'Pulley held on its shaft by a key: force on the key, shear stress, bearing stress',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 8, max: 45, step: 1, unit: 'kW' },
    s: { min: 150, max: 600, step: 10, unit: 'rpm' },
    d: { min: 40, max: 80, step: 5, unit: 'mm' },
    b: { min: 10, max: 22, step: 2, unit: 'mm' },
    t: { min: 8, max: 14, step: 1, unit: 'mm' },
    L: { min: 50, max: 120, step: 5, unit: 'mm' },
  },
  constraints: [
    { rule: 'the key fits the shaft', test: (v) => v.b >= 0.22 * v.d && v.b <= 0.33 * v.d && v.t <= v.b && v.t >= 0.55 * v.b && v.L >= v.d && v.L <= 2 * v.d },
    { rule: 'the shear stress is 15 to 60 MPa', test: (v) => { let r; try { r = keyedShaft(v); } catch { return false; } return r.q >= 15 && r.q <= 60; } },
  ],

  stem: 'A motor sends {N} kW to a concrete mixer through a pulley that turns at {s} rpm. The pulley sits on a shaft {d} mm in diameter. A flat steel key {b} mm wide, {t} mm thick and {L} mm long joins them. Half of its thickness lies in the shaft and half in the pulley. Leave out the friction between pulley and shaft.',

  figure: figKeyShaft,
  model: keyedShaft,
  live: null,

  items: [
    {
      ask: 'Determine the force on the key at the surface of the shaft.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedDiameter', value: (v, r) => r.F / 2 },
        { name: 'radiansLeftOut', value: (v, r) => (2 * 60 * v.N * 1000) / (v.s * v.d) },
        { name: 'turnsAsRadians', value: (v, r) => (2000 * v.N) / (v.s * v.d) },
        { name: 'torqueOnly', value: (v, r) => r.T / 1000 },
        { name: 'doubled', value: (v, r) => 2 * r.F },
        { name: 'halfPi', value: (v, r) => (r.F * 2) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'Determine the average shear stress in the key.',
      pick: 'q', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedThickness', value: (v, r) => (1000 * r.F) / (v.t * v.L) },
        { name: 'twoAreas', value: (v, r) => r.q / 2 },
        { name: 'endArea', value: (v, r) => (1000 * r.F) / (v.b * v.t) },
        { name: 'oneAndHalf', value: (v, r) => 1.5 * r.q },
        { name: 'bearingArea', value: (v, r) => r.f },
        { name: 'usedDiameterArm', value: (v, r) => (1000 * r.F) / (v.b * v.d) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
    {
      ask: 'With the force of item 1, determine the bearing stress between the key and the shaft.',
      pick: 'f', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'wholeThickness', value: (v, r) => r.f / 2 },
        { name: 'onTheWidth', value: (v, r) => r.q },
        { name: 'doubled', value: (v, r) => 2 * r.f },
        { name: 'halfWidth', value: (v, r) => 2 * r.q },
        { name: 'shaftDiameter', value: (v, r) => (2000 * r.F) / (v.t * v.d) },
        { name: 'oneAndHalf', value: (v, r) => 1.5 * r.f },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.f) >= 0.03 * r.f,
    },
  ],

  solution: (v, r) => [
    `T = P/ω = 1000(${v.N})/[2π(${v.s})/60] = ${g(r.T)} N·m. It acts at the radius of ${g(v.d / 2)} mm: F = ${g(r.T)}/${g(v.d / 2)} = ${say(r.F)} kN.`,
    `The key would be cut along the surface of the shaft, on ${v.b} by ${v.L} mm: ${g(1000 * r.F)}/[${v.b}(${v.L})] = ${say(r.q)} MPa.`,
    `Only half the thickness presses on the shaft: ${g(1000 * r.F)}/[(${v.t}/2)(${v.L})] = ${say(r.f)} MPa. The key is usually made to fail first, because it is much cheaper than the shaft.`,
  ],

  refs: ['Strength of materials: torsion, shear and bearing in keys'],

  // Hand-solved: 1018.592 N m: 40.7437; 31.8310; 101.859.
  reference_instance: { vars: { N: 32, s: 300, d: 50, b: 16, t: 10, L: 80 }, answers: ['40.7', '31.8', '102'] },

  status: 'verified',
  bank_version: null,
};
