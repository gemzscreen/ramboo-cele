// PSAD-SOM-SPHERE-001 — sphere of two bolted halves: wall stress, bolt force, growth.
// Situation. Original scenario and wording (ROADMAP §3).
import { boltedSphere } from '../../../js/models/boltedSphere.js';
import { figBoltedSphere } from '../../../js/figures/liftsAndTubes.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-SPHERE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.pressure-vessels',
  archetype: 'Sphere of two bolted halves: wall stress, bolt force, growth',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 1.2, max: 3, step: 0.2, unit: 'm' },
    t: { min: 8, max: 20, step: 1, unit: 'mm' },
    p: { min: 0.6, max: 2, step: 0.1, unit: 'MPa' },
    n: { min: 24, max: 72, step: 4, unit: 'bolts' },
  },
  constraints: [
    { rule: 'the wall stress is 30 to 110 MPa', test: (v) => { let r; try { r = boltedSphere(v); } catch { return false; } return r.s >= 30 && r.s <= 110; } },
    { rule: 'each bolt takes 30 to 200 kN', test: (v) => { let r; try { r = boltedSphere(v); } catch { return false; } return r.Fb >= 30 && r.Fb <= 200; } },
  ],

  stem: 'A steel sphere stores gas at a gauge pressure of {p} MPa. Its inside diameter is {D} m and its wall is {t} mm thick. It is made of two halves, joined by {n} equal bolts through flanges around the middle. The gas acts over the full inside diameter at the joint. Take E = 200 GPa and a Poisson’s ratio of 0.30, treat the wall as thin, and neglect the weights and the stiffness of the flanges.',

  figure: figBoltedSphere,
  model: boltedSphere,
  live: null,

  items: [
    {
      ask: 'Determine the tensile stress in the wall away from the joint.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'usedCylinder', value: (v, r) => 2 * r.s },
        { name: 'usedRadiusForDiameter', value: (v, r) => r.s / 2 },
        { name: 'usedLongRadius', value: (v, r) => 4 * r.s },
        { name: 'addedPoisson', value: (v, r) => 1.3 * r.s },
        { name: 'subtractedPoisson', value: (v, r) => 0.7 * r.s },
      ],
    },
    {
      ask: 'Determine the force in each bolt from the gas pressure, without any initial tightening.',
      pick: 'Fb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedCurvedSurface', value: (v, r) => 2 * r.Fb },
        { name: 'usedDiameterSquared', value: (v, r) => (4 * r.Fb) / Math.PI },
        { name: 'usedWholeSurface', value: (v, r) => 4 * r.Fb },
        { name: 'sharedByTwoRows', value: (v, r) => r.Fb / 2 },
        { name: 'usedRadiusTimesDiameter', value: (v, r) => (2 * r.Fb) / Math.PI },
      ],
    },
    {
      ask: 'By how much does the inside diameter grow under the pressure?',
      pick: 'dD', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutOtherDirection', value: (v, r) => r.dD / 0.7 },
        { name: 'addedOtherDirection', value: (v, r) => (1.3 * r.dD) / 0.7 },
        { name: 'gaveRadius', value: (v, r) => r.dD / 2 },
        { name: 'usedCylinder', value: (v, r) => (1.7 * r.dD) / 0.7 },
        { name: 'gaveCircumference', value: (v, r) => Math.PI * r.dD },
      ],
    },
  ],

  solution: (v, r) => [
    `Cut the sphere in half: the wall holds the pressure on the circle inside, so the stress is pD/(4t) = ${v.p}(${g(1000 * v.D)})/[4(${v.t})] = ${say(r.s)} MPa in every direction along the wall.`,
    `Force that parts the halves: ${v.p}(π/4)(${g(1000 * v.D)})² = ${g(r.F)} kN.`,
    `Each bolt: ${g(r.F)}/${v.n} = ${say(r.Fb)} kN.`,
    `Strain in the wall, with equal stress in both directions: ${g(r.s)}(1 − 0.30)/200 000 = ${g((r.s * 0.7) / 200)} × 10⁻³.`,
    `The diameter grows by the same strain: ${g((r.s * 0.7) / 200)} × 10⁻³(${g(1000 * v.D)}) = ${say(r.dD)} mm.`,
  ],

  refs: ['Strength of materials: thin-walled spheres, strain in two directions'],

  // Hand-solved: 1.2(2000)/40 = 60; 3770/60 = 62.8; 60(0.7)/200 000 × 2000 = 0.42.
  reference_instance: { vars: { D: 2, t: 10, p: 1.2, n: 60 }, answers: ['60.0', '62.8', '0.420'] },

  status: 'verified',
  bank_version: null,
};
