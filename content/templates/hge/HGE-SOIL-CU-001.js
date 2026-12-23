// HGE-SOIL-CU-001 — consolidated-undrained triaxial test: total and effective friction angles, pore pressure parameter.
// Situation. Original scenario and wording (ROADMAP §3).
import { undrainedTriaxial } from '../../../js/models/undrainedTriaxial.js';
import { figUndrained } from '../../../js/figures/waterAndStress.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-CU-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.lab-shear-tests',
  archetype: 'Consolidated-undrained triaxial test: total and effective friction angles, pore pressure parameter',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    s3: { min: 100, max: 400, step: 10, unit: 'kPa' },
    dd: { min: 60, max: 400, step: 5, unit: 'kPa' },
    uf: { min: 40, max: 280, step: 5, unit: 'kPa' },
  },
  constraints: [
    { rule: 'friction angle for effective stresses from 22° to 35°', test: (v) => { let r; try { r = undrainedTriaxial(v); } catch { return false; } return r.phie >= 22 && r.phie <= 35; } },
    { rule: 'friction angle for total stresses from 12° to 24°', test: (v) => { let r; try { r = undrainedTriaxial(v); } catch { return false; } return r.phi >= 12 && r.phi <= 24; } },
    { rule: 'pore pressure parameter from 0.5 to 1.1', test: (v) => { let r; try { r = undrainedTriaxial(v); } catch { return false; } return r.Af >= 0.5 && r.Af <= 1.1; } },
  ],

  stem: 'A specimen of normally consolidated clay is consolidated in a triaxial cell under a pressure of {s3} kPa, with no back pressure. The drain is then closed and the axial load is increased. At failure, the added axial stress is {dd} kPa and the pore water pressure is {uf} kPa. Take the cohesion as zero for both total and effective stresses.',

  figure: figUndrained,
  model: undrainedTriaxial,
  live: null,

  items: [
    {
      ask: 'Determine the angle of friction in terms of total stresses.',
      pick: 'phi', unit: 'deg', sig: 3,
      distractors: [
        { name: 'usedTangent', value: (v, r) => (Math.atan(v.dd / (r.s1 + v.s3)) * 180) / Math.PI },
        { name: 'usedCellPressureOnly', value: (v, r) => (Math.asin(v.dd / (2 * v.s3)) * 180) / Math.PI },
        { name: 'gaveEffectiveAngle', value: (v, r) => r.phie },
        { name: 'usedMajorStress', value: (v, r) => (Math.asin(v.dd / (2 * r.s1)) * 180) / Math.PI },
        { name: 'usedHalfTheAngle', value: (v, r) => r.phi / 2 },
      ],
      valid: (x) => x < 90,
    },
    {
      ask: 'Determine the angle of friction in terms of effective stresses.',
      pick: 'phie', unit: 'deg', sig: 3,
      distractors: [
        { name: 'gaveTotalAngle', value: (v, r) => r.phi },
        { name: 'tookPorePressureOnce', value: (v, r) => (Math.asin(v.dd / (r.s1 + v.s3 - v.uf)) * 180) / Math.PI },
        { name: 'usedTangent', value: (v, r) => (Math.atan(v.dd / (r.s1 + v.s3 - 2 * v.uf)) * 180) / Math.PI },
        { name: 'addedPorePressure', value: (v, r) => (Math.asin(v.dd / (r.s1 + v.s3 + 2 * v.uf)) * 180) / Math.PI },
        { name: 'dividedByLargerStress', value: (v, r) => (Math.asin(v.dd / (r.s1 - v.uf)) * 180) / Math.PI },
      ],
    },
    {
      ask: 'Determine Skempton’s pore pressure parameter A at failure.',
      pick: 'Af', unit: '', sig: 3,
      distractors: [
        { name: 'usedCellPressure', value: (v, r) => v.uf / v.s3 },
        { name: 'usedMajorStress', value: (v, r) => v.uf / r.s1 },
        { name: 'invertedTheRatio', value: (v, r) => 1 / r.Af },
        { name: 'usedHalfTheStress', value: (v, r) => 2 * r.Af },
      ],
    },
  ],

  solution: (v, r) => [
    `Major principal stress at failure: ${v.s3} + ${v.dd} = ${r.s1} kPa.`,
    `Total stresses, with c = 0: sin φ = (σ₁ − σ₃)/(σ₁ + σ₃) = ${v.dd}/${r.s1 + v.s3} = ${g(v.dd / (r.s1 + v.s3))}, so φ = ${say(r.phi)}°.`,
    `Effective stresses: σ₁′ = ${r.s1} − ${v.uf} = ${r.s1 - v.uf} kPa and σ₃′ = ${v.s3} − ${v.uf} = ${v.s3 - v.uf} kPa. sin φ′ = ${v.dd}/${r.s1 + v.s3 - 2 * v.uf} = ${g(v.dd / (r.s1 + v.s3 - 2 * v.uf))}, so φ′ = ${say(r.phie)}°.`,
    `The cell pressure does not change after the drain is closed, so A = u/(σ₁ − σ₃) = ${v.uf}/${v.dd} = ${say(r.Af)}.`,
  ],

  refs: ['Mohr-Coulomb failure with no cohesion: sin φ = (σ₁ − σ₃)/(σ₁ + σ₃)', 'Skempton’s pore pressure parameters'],

  // Hand-solved: asin(170/570) = 17.35°; asin(170/350) = 29.06°; 110/170 = 0.647.
  reference_instance: { vars: { s3: 200, dd: 170, uf: 110 }, answers: ['17.4', '29.1', '0.647'] },

  status: 'verified',
  bank_version: null,
};
