// PSAD-SOM-BOLTEDLID-001 — tank lid with tightened bolts: load on a bolt, force in it under pressure, pressure that opens the joint.
// Situation. Original scenario and wording (ROADMAP §3).
import { boltedLid } from '../../../js/models/boltedLid.js';
import { figBoltedLid } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-BOLTEDLID-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Tank lid with tightened bolts: load on a bolt, force in it under pressure, pressure that opens the joint',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 300, max: 600, step: 20, unit: 'mm' },
    p: { min: 0.6, max: 1.6, step: 0.1, unit: 'MPa' },
    n: { min: 12, max: 24, step: 2, unit: '' },
    Fi: { min: 20, max: 60, step: 2, unit: 'kN' },
    m: { min: 3, max: 6, step: 1, unit: '' },
  },
  constraints: [
    { rule: 'the bolts are tightened enough', test: (v) => { let r; try { r = boltedLid(v); } catch { return false; } return r.P >= 0.45 * v.Fi && r.P <= 0.85 * v.Fi; } },
    { rule: 'a common spacing of the bolts', test: (v) => (Math.PI * (v.D + 80)) / v.n >= 70 && (Math.PI * (v.D + 80)) / v.n <= 130 },
  ],

  stem: 'The lid of a water-pressure tank is held by {n} bolts. The seal keeps the water within a circle {D} mm in diameter. Each bolt is first tightened to a tension of {Fi} kN, which presses the lid against the flange. Then the pressure in the tank rises to {p} MPa. For the same change of length, the clamped parts take {m} times as much force as the bolt.',

  figure: figBoltedLid,
  model: boltedLid,
  live: null,

  items: [
    {
      ask: 'Divide the total force of the water on the lid equally among the bolts. How much is it per bolt?',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPi', value: (v, r) => (v.p * v.D * v.D) / 4000 / v.n },
        { name: 'usedDiameter', value: (v, r) => (v.p * Math.PI * v.D * v.D) / 1000 / v.n },
        { name: 'square', value: (v, r) => (v.p * v.D * v.D) / 1000 / v.n },
        { name: 'oneBoltLess', value: (v, r) => r.all / (v.n - 2) },
        { name: 'halfBolts', value: (v, r) => (2 * r.all) / v.n },
        { name: 'twoMore', value: (v, r) => r.all / (v.n + 4) },
        { name: 'halfCircle', value: (v, r) => r.P / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'Determine the tension in each bolt under this pressure. The lid still touches the flange.',
      pick: 'Fb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'sum', value: (v, r) => v.Fi + r.P },
        { name: 'noChange', value: (v, r) => v.Fi },
        { name: 'otherShare', value: (v, r) => v.Fi + (1 - r.C) * r.P },
        { name: 'difference', value: (v, r) => v.Fi - r.C * r.P },
        { name: 'ratioOnly', value: (v, r) => v.Fi + r.P / v.m },
        { name: 'halfEach', value: (v, r) => v.Fi + r.P / 2 },
        { name: 'clampedParts', value: (v, r) => r.Fc },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fb) >= 0.012 * r.Fb,
    },
    {
      ask: 'At which pressure does the lid lose contact with the flange?',
      pick: 'po', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'preloadOnly', value: (v, r) => r.po * (1 - r.C) },
        { name: 'otherShare', value: (v, r) => (r.po * (1 - r.C)) / r.C },
        { name: 'halfShare', value: (v, r) => r.po * (1 - r.C) * 2 },
        { name: 'addedShare', value: (v, r) => r.po * (1 - r.C) * (1 + r.C) },
        { name: 'fromBoltForce', value: (v, r) => (r.Fb * v.n * 1000) / r.A / (1 - r.C) },
        { name: 'leftOutPi', value: (v, r) => r.po * Math.PI / 4 },
        { name: 'added', value: (v, r) => v.p + r.po * (1 - r.C) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.po) >= 0.03 * r.po,
    },
  ],

  solution: (v, r) => [
    `The pressure acts on the circle inside the seal: ${v.p}(π/4)(${v.D})² = ${g(1000 * r.all)} N = ${g(r.all)} kN. Each of the ${v.n} bolts gets ${say(r.P)} kN.`,
    `When the lid moves out a little, the bolt becomes longer and the clamped parts, which were pressed together, open by the same amount. The bolt takes 1/(1 + ${v.m}) = ${g(r.C)} of the new load. The other ${g(1 - r.C)} of the new load is taken off the force that presses the lid against the flange. F = ${v.Fi} + ${g(r.C)}(${g(r.P)}) = ${say(r.Fb)} kN. Good tightening keeps the change of force in the bolt small, and this protects it from fatigue.`,
    `The force that presses the lid against the flange falls from ${v.Fi} kN per bolt to zero when ${g(1 - r.C)}P = ${v.Fi}, so P = ${g(r.Po)} kN per bolt. p = ${v.n}(${g(1000 * r.Po)})/[(π/4)(${v.D})²] = ${say(r.po)} MPa. Above this pressure the bolts carry the whole load alone, and the seal leaks.`,
  ],

  refs: ['Strength of materials: statically indeterminate axial load'],

  // Hand-solved: 400 mm, 1.2 MPa: 48 pi/16 = 9.42478; 16 + 9.42478/5 = 17.885; 20 kN a bolt: 320/(40 pi) = 2.54648.
  reference_instance: { vars: { D: 400, p: 1.2, n: 16, Fi: 16, m: 4 }, answers: ['9.42', '17.9', '2.55'] },

  status: 'verified',
  bank_version: null,
};
