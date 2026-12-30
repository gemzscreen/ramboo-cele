// PSAD-SOM-SLEEVE-001 — bolt in a bronze sleeve: stresses after a part turn of the nut, stress after warming.
// Situation. Original scenario and wording (ROADMAP §3).
import { boltSleeve } from '../../../js/models/boltSleeve.js';
import { figBoltSleeve } from '../../../js/figures/framesAndFastenings.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-SLEEVE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.axial-stress-strain',
  archetype: 'Bolt in a bronze sleeve: stresses after a part turn of the nut, stress after warming',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    db: { min: 16, max: 24, step: 2, unit: 'mm' },
    As: { min: 500, max: 1200, step: 50, unit: 'mm²' },
    L: { min: 250, max: 600, step: 50, unit: 'mm' },
    p: { min: 2, max: 3, step: 0.5, unit: 'mm' },
    q: { min: 0.125, max: 0.5, step: 0.125, unit: 'turn' },
    dT: { min: 15, max: 50, step: 5, unit: '°C' },
  },
  constraints: [
    { rule: 'a thread that suits the bolt', test: (v) => v.db === 16 ? v.p === 2 : v.db === 24 ? v.p === 3 : v.p === 2.5 },
    { rule: 'the bolt is stressed to 80 to 200 MPa, and the warm bolt to 240 at most', test: (v) => { let r; try { r = boltSleeve(v); } catch { return false; } return r.sb >= 80 && r.sb <= 200 && r.sb2 <= 240; } },
    { rule: 'the warming adds at least 8% to the stress', test: (v) => { let r; try { r = boltSleeve(v); } catch { return false; } return r.sb2 >= 1.08 * r.sb; } },
  ],

  stem: 'A steel bolt {db} mm in diameter passes through a bronze sleeve {L} mm long with a cross-section of {As} mm². The nut is first tightened by hand until all parts just touch, and is then turned by {q} of a full turn more. The pitch of the thread is {p} mm. E = 200 GPa for steel and 100 GPa for bronze. The coefficients of expansion are 12 × 10⁻⁶ per °C for steel and 18 × 10⁻⁶ per °C for bronze. Use the full area of the bolt, take its length as that of the sleeve, and neglect the deformation of the nut and the head.',

  figure: figBoltSleeve,
  model: boltSleeve,
  live: null,

  items: [
    {
      ask: 'Determine the tensile stress in the bolt after the turn.',
      pick: 'sb', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutSleeve', value: (v, r) => (200000 * v.p * v.q) / v.L },
        { name: 'gaveSleeve', value: (v, r) => r.ss },
        { name: 'sharedMovementEqually', value: (v, r) => (100000 * v.p * v.q) / v.L },
        { name: 'usedSteelForSleeve', value: (v, r) => ((v.p * v.q) / v.L / (1 / (200 * r.Ab) + 1 / (200 * v.As))) * 1000 / r.Ab },
      ],
    },
    {
      ask: 'Determine the compressive stress in the sleeve after the turn.',
      pick: 'ss', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'gaveBolt', value: (v, r) => r.sb },
        { name: 'leftOutBolt', value: (v, r) => (100000 * v.p * v.q) / v.L },
        { name: 'usedModulusRatio', value: (v, r) => r.sb / 2 },
        { name: 'addedAreas', value: (v, r) => (1000 * r.P) / (v.As + r.Ab) },
        { name: 'subtractedAreas', value: (v, r) => (1000 * r.P) / (v.As - r.Ab) },
      ],
    },
    {
      ask: 'The whole assembly then warms up by {dT} °C. Determine the stress in the bolt.',
      pick: 'sb2', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'leftOutWarming', value: (v, r) => r.sb },
        { name: 'loosenedTheBolt', value: (v, r) => (1000 * (r.P - r.dP)) / r.Ab },
        { name: 'heldRigid', value: (v, r) => r.sb + 200000 * 6e-6 * v.dT },
        { name: 'usedSteelExpansion', value: (v, r) => (1000 * (r.P + 2 * r.dP)) / r.Ab },
        { name: 'gaveAddedStress', value: (v, r) => (1000 * r.dP) / r.Ab },
      ],
    },
  ],

  solution: (v, r) => [
    `The nut moves ${v.q}(${v.p}) = ${g(v.p * v.q)} mm along the bolt. The bolt gets longer and the sleeve shorter, and together they take up this movement.`,
    `Both carry the same force P. Bolt area: (π/4)(${v.db})² = ${g(r.Ab)} mm².`,
    `PL/AE of the bolt plus PL/AE of the sleeve is ${g(v.p * v.q)} mm: with L = ${v.L} mm, P = ${g(r.P)} kN.`,
    `Bolt: ${g(1000 * r.P)}/${g(r.Ab)} = ${say(r.sb)} MPa, tension. Sleeve: ${g(1000 * r.P)}/${v.As} = ${say(r.ss)} MPa, compression.`,
    `Bronze expands more than steel, so warming tightens the assembly. Free difference: (18 − 12) × 10⁻⁶(${v.dT})(${v.L}) = ${g(6e-6 * v.dT * v.L)} mm, which adds ${g(r.dP)} kN in the same way.`,
    `Bolt: (${g(r.P)} + ${g(r.dP)})(1000)/${g(r.Ab)} = ${say(r.sb2)} MPa.`,
  ],

  refs: ['Axial deformation: PL/AE and αLΔT in statically indeterminate members'],

  // Hand-solved: 57.81 kN; 184 and 64.2; + 8.880 kN: 212.
  reference_instance: { vars: { db: 20, As: 900, L: 400, p: 2.5, q: 0.25, dT: 40 }, answers: ['184', '64.2', '212'] },

  status: 'verified',
  bank_version: null,
};
