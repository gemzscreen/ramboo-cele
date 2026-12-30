// PSAD-SOM-WARMSTRUT-001 — pipe strut between two walls: slenderness, buckling load, warming that buckles it.
// Situation. Original scenario and wording (ROADMAP §3).
import { warmStrut } from '../../../js/models/warmStrut.js';
import { figWarmStrut } from '../../../js/figures/testsAndDetails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-WARMSTRUT-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.column-buckling',
  archetype: 'Pipe strut between two walls: slenderness, buckling load, warming that buckles it',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 60, max: 140, step: 5, unit: 'mm' },
    t: { min: 3, max: 6, step: 1, unit: 'mm' },
    L: { min: 3.5, max: 7, step: 0.5, unit: 'm' },
  },
  constraints: [
    { rule: 'the slenderness ratio is 125 to 200', test: (v) => { let r; try { r = warmStrut(v); } catch { return false; } return r.sl >= 125 && r.sl <= 200; } },
  ],

  stem: 'A steel pipe is used as a level strut between two heavy walls that do not move. It has an outside diameter of {D} mm and a wall thickness of {t} mm. The strut is {L} m long and pinned at both ends. When it is put in place it just touches the pins, without any force. Later the sun warms it evenly. Use E = 200 GPa and a coefficient of expansion of 12 × 10⁻⁶ per °C. Neglect the weight of the pipe. The steel stays elastic.',

  figure: figWarmStrut,
  model: warmStrut,
  live: null,

  items: [
    {
      ask: 'Determine the slenderness ratio of the strut.',
      pick: 'sl', unit: '', sig: 3,
      distractors: [
        { name: 'usedDiameter', value: (v, r) => (1000 * v.L) / v.D },
        { name: 'usedSolidRod', value: (v, r) => (4000 * v.L) / v.D },
        { name: 'tookFixedEnds', value: (v, r) => r.sl / 2 },
        { name: 'tookOneFixedEnd', value: (v, r) => 0.7 * r.sl },
        { name: 'usedOuterRadius', value: (v, r) => (2000 * v.L) / v.D },
        { name: 'tookFreeEnd', value: (v, r) => 2 * r.sl },
      ],
    },
    {
      ask: 'Determine the axial force at which the strut buckles.',
      pick: 'Pcr', unit: 'kN', sig: 3,
      distractors: [
        { name: 'tookFixedEnds', value: (v, r) => 4 * r.Pcr },
        { name: 'tookOneFixedEnd', value: (v, r) => r.Pcr / 0.49 },
        { name: 'tookFreeEnd', value: (v, r) => r.Pcr / 4 },
        { name: 'usedSolidRod', value: (v, r) => (Math.PI ** 3 * 200 * v.D ** 4) / 64 / (1e6 * v.L ** 2) },
        { name: 'leftOutOnePi', value: (v, r) => r.Pcr / Math.PI },
      ],
    },
    {
      ask: 'By how many degrees must the strut warm up to buckle?',
      pick: 'dT', unit: '°C', sig: 3,
      distractors: [
        { name: 'tookFixedEnds', value: (v, r) => 4 * r.dT },
        { name: 'tookOneFixedEnd', value: (v, r) => r.dT / 0.49 },
        { name: 'tookFreeEnd', value: (v, r) => r.dT / 4 },
        { name: 'leftOutOnePi', value: (v, r) => r.dT / Math.PI },
        { name: 'usedSolidRod', value: (v, r) => (Math.PI ** 2 * v.D ** 2) / 16 / (12e-6 * 1e6 * v.L ** 2) },
      ],
    },
  ],

  solution: (v, r) => [
    `Inside diameter: ${v.D} − 2(${v.t}) = ${g(r.d)} mm. For a pipe, r = √(D² + d²)/4 = ${g(r.rad)} mm.`,
    `Slenderness ratio: ${1000 * v.L}/${g(r.rad)} = ${say(r.sl)}.`,
    `Critical stress: π²(200 000)/${g(r.sl)}² = ${g(r.scr)} MPa. Area: (π/4)(${v.D}² − ${g(r.d)}²) = ${g(r.A)} mm².`,
    `Buckling load: ${g(r.scr)}(${g(r.A)})/1000 = ${say(r.Pcr)} kN.`,
    `The walls stop the strut from getting longer, so its stress is EαΔT until it buckles.`,
    `ΔT = ${g(r.scr)}/[200 000(12 × 10⁻⁶)] = ${say(r.dT)} °C. The area cancels out.`,
  ],

  refs: ['Euler buckling with hinged ends', 'Thermal stress in a member that cannot expand'],

  // Hand-solved: 5000/33.634 = 148.7; 89.32(1492.3) = 133.3 kN; 89.32/2.4 = 37.2.
  reference_instance: { vars: { D: 100, t: 5, L: 5 }, answers: ['149', '133', '37.2'] },

  status: 'verified',
  bank_version: null,
};
