// PSAD-SOM-COILSPRING-001 — helical spring: largest shear stress in the wire, shortening at rest, shortening when the load is dropped.
// Situation. Original scenario and wording (ROADMAP §3).
import { coilSpring } from '../../../js/models/coilSpring.js';
import { figCoilSpring } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-COILSPRING-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.torsion',
  archetype: 'Helical spring: largest shear stress in the wire, shortening at rest, shortening when the load is dropped',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 60, max: 150, step: 5, unit: 'mm' },
    d: { min: 8, max: 16, step: 1, unit: 'mm' },
    n: { min: 6, max: 12, step: 1, unit: '' },
    P: { min: 300, max: 3000, step: 50, unit: 'N' },
    h: { min: 30, max: 200, step: 10, unit: 'mm' },
    G: { min: 80, max: 81, step: 1, unit: 'GPa' },
  },
  constraints: [
    { rule: 'one steel', test: (v) => v.G === 80 },
    { rule: 'a common shape of spring', test: (v) => v.D >= 6 * v.d && v.D <= 10 * v.d },
    { rule: 'the shortening fits the coils', test: (v) => { let r; try { r = coilSpring(v); } catch { return false; } return r.y >= 10 && r.y <= 60 && r.tau >= 80 && r.ym <= 4 * v.n * v.d && (r.tau * r.ym) / r.y <= 750; } },
  ],

  stem: 'A spring under a machine is a coil of round spring-steel wire. The wire has a diameter of {d} mm, the mean diameter of the coils is {D} mm, and {n} coils are working. G = {G} GPa. The spring carries a load of {P} N along its axis. The coils do not touch each other, and the wire stays elastic.',

  figure: figCoilSpring,
  model: coilSpring,
  live: null,

  items: [
    {
      ask: 'Determine the largest shear stress in the wire. Add the direct shear, taken as uniform over the wire, to the torsion, and neglect the extra stress from the curvature of the wire.',
      pick: 'tau', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'torsionOnly', value: (v, r) => r.tw },
        { name: 'subtracted', value: (v, r) => r.tw - r.dir },
        { name: 'usedDiameter', value: (v, r) => 2 * r.tw + r.dir },
        { name: 'halfTorsion', value: (v, r) => r.tw / 2 + r.dir },
        { name: 'directTwice', value: (v, r) => r.tw + 2 * r.dir },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tau) >= 0.025 * r.tau,
    },
    {
      ask: 'By how much does the spring shorten under this load at rest?',
      pick: 'y', unit: 'mm', sig: 3,
      distractors: [
        { name: 'radiusCubed', value: (v, r) => r.y / 8 },
        { name: 'halfOfIt', value: (v, r) => r.y / 2 },
        { name: 'twice', value: (v, r) => 2 * r.y },
        { name: 'polarOfTube', value: (v, r) => r.y * 0.75 },
        { name: 'oneCoilLess', value: (v, r) => (r.y * (v.n - 1)) / v.n },
        { name: 'twoCoilsMore', value: (v, r) => (r.y * (v.n + 2)) / v.n },
        { name: 'outsideDiameter', value: (v, r) => r.y * ((v.D + v.d) / v.D) ** 3 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.y) >= 0.03 * r.y,
    },
    {
      ask: 'The load is now lifted and falls from {h} mm above the unloaded spring. Neglect all losses. What is the largest shortening of the spring?',
      pick: 'ym', unit: 'mm', sig: 3,
      distractors: [
        { name: 'noRest', value: (v, r) => Math.sqrt(2 * v.h * r.y) },
        { name: 'twiceStatic', value: (v, r) => 2 * r.y },
        { name: 'leftOutDrop', value: (v, r) => Math.sqrt(r.y * r.y + 2 * v.h * r.y) },
        { name: 'addedDrop', value: (v, r) => r.y + v.h },
        { name: 'halfDrop', value: (v, r) => r.y + Math.sqrt(r.y * r.y + v.h * r.y) },
        { name: 'noSquare', value: (v, r) => r.y + Math.sqrt(2 * v.h * r.y) },
        { name: 'fourTimes', value: (v, r) => r.y + Math.sqrt(r.y * r.y + 4 * v.h * r.y) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.ym) >= 0.03 * r.ym,
    },
  ],

  solution: (v, r) => [
    `The load twists the wire with T = PD/2 = ${v.P}(${v.D})/2 = ${(v.P * v.D) / 2} N·mm. Torsion gives 16T/(πd³) = 8PD/(πd³) = ${g(r.tw)} MPa, and the direct shear gives P/A = ${g(r.dir)} MPa. At the inside of the coil the two add: ${say(r.tau)} MPa.`,
    `y = 8PD³n/(Gd⁴) = 8(${v.P})(${v.D})³(${v.n})/[80 000(${v.d})⁴] = ${say(r.y)} mm. It comes almost only from the twist of the long wire.`,
    `The load falls ${v.h} mm plus the shortening y<sub>m</sub>. Its work goes into the spring: P(h + y<sub>m</sub>) = (P/y)y<sub>m</sub>²/2. This gives y<sub>m</sub> = y + √(y² + 2hy) = ${g(r.y)} + √[${g(r.y)}² + 2(${v.h})(${g(r.y)})] = ${say(r.ym)} mm. The stress grows in the same proportion.`,
  ],

  refs: ['Strength of materials: torsion, helical springs'],

  // Hand-solved: 100 and 12 mm, 1200 N, 8 coils: 8(1200)(100)/(1728 pi) = 176.839 + 10.610; 9.6 x 10^9 x 8/(80 000 x 20 736) = 46.296; 100 mm: 46.296 + sqrt(2143.3 + 9259.3).
  reference_instance: { vars: { D: 100, d: 12, n: 8, P: 1200, h: 100, G: 80 }, answers: ['187', '46.3', '153'] },

  status: 'verified',
  bank_version: null,
};
