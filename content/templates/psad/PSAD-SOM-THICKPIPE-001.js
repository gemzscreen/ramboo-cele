// PSAD-SOM-THICKPIPE-001 — thick-walled pipe under high pressure: hoop stress at the inside and outside, least wall.
// Situation. Original scenario and wording (ROADMAP §3).
import { thickPipe } from '../../../js/models/thickPipe.js';
import { figThickPipe } from '../../../js/figures/pipesAndHangers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-THICKPIPE-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.pressure-vessels',
  archetype: 'Thick-walled pipe under high pressure: hoop stress at the inside and outside, least wall',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    di: { min: 60, max: 200, step: 10, unit: 'mm' },
    t: { min: 15, max: 70, step: 5, unit: 'mm' },
    p: { min: 15, max: 60, step: 5, unit: 'MPa' },
    S: { min: 80, max: 180, step: 10, unit: 'MPa' },
  },
  constraints: [
    { rule: 'a thick wall', test: (v) => v.t >= 0.15 * v.di && v.t <= 0.4 * v.di },
    { rule: 'the stresses are of common size', test: (v) => { let r; try { r = thickPipe(v); } catch { return false; } return r.si <= 200 && v.S >= 2.2 * v.p && Math.abs(r.tm - v.t) >= 0.06 * v.t && r.tm >= 10; } },
  ],

  stem: 'A steel pipe of a hydraulic press has an inside diameter of {di} mm and a wall {t} mm thick. The oil inside has a pressure of {p} MPa. The wall is too thick for the thin-wall formula, so the hoop stress at a radius r is found from the formula of Lamé, σ = [pr<sub>i</sub>²/(r<sub>o</sub>² − r<sub>i</sub>²)](1 + r<sub>o</sub>²/r²).',

  figure: figThickPipe,
  model: thickPipe,
  live: null,

  items: [
    {
      ask: 'Determine the hoop stress at the inside of the wall.',
      pick: 'si', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'thinWall', value: (v, r) => (v.p * r.a) / v.t },
        { name: 'meanRadius', value: (v, r) => (v.p * (r.a + v.t / 2)) / v.t },
        { name: 'outsideRadius', value: (v, r) => (v.p * r.b) / v.t },
        { name: 'atOutside', value: (v, r) => r.so },
        { name: 'notSquared', value: (v, r) => (v.p * (r.b + r.a)) / v.t },
        { name: 'leftOutOne', value: (v, r) => (v.p * r.b * r.b) / r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.si) >= 0.03 * r.si,
    },
    {
      ask: 'Determine the hoop stress at the outside of the wall.',
      pick: 'so', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'inside', value: (v, r) => r.si },
        { name: 'average', value: (v, r) => (v.p * r.a) / v.t },
        { name: 'leftOutOne', value: (v, r) => r.so / 2 },
        { name: 'straightRatio', value: (v, r) => (r.si * r.a) / r.b },
        { name: 'squareRatio', value: (v, r) => (r.si * r.a * r.a) / (r.b * r.b) },
        { name: 'outsideRadius', value: (v, r) => (2 * v.p * r.b * r.b) / r.k },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.so) >= 0.03 * r.so,
    },
    {
      ask: 'Another pipe has the same inside diameter and the same pressure. Its hoop stress may not exceed {S} MPa. Use the formula of Lamé again. What is the least thickness of its wall?',
      pick: 'tm', unit: 'mm', sig: 3,
      distractors: [
        { name: 'thinWall', value: (v, r) => (v.p * r.a) / v.S },
        { name: 'usedDiameter', value: (v, r) => (v.p * v.di) / v.S },
        { name: 'checkedOutside', value: (v, r) => r.a * (Math.sqrt(1 + (2 * v.p) / v.S) - 1) },
        { name: 'proportion', value: (v, r) => (v.t * r.si) / v.S },
        { name: 'noRoot', value: (v, r) => (2 * v.p * r.a) / (v.S - v.p) },
        { name: 'leftOutOne', value: (v, r) => r.a * (Math.sqrt(v.S / (v.S - v.p)) - 1) },
        { name: 'thinOutside', value: (v, r) => (v.p * r.a) / (v.S - v.p) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tm) >= 0.03 * r.tm,
    },
  ],

  solution: (v, r) => [
    `r<sub>i</sub> = ${v.di / 2} mm and r<sub>o</sub> = ${v.di / 2} + ${v.t} = ${r.b} mm. At r = r<sub>i</sub> the formula becomes σ = p(r<sub>o</sub>² + r<sub>i</sub>²)/(r<sub>o</sub>² − r<sub>i</sub>²) = ${v.p}(${r.b * r.b + r.a * r.a})/${r.k} = ${say(r.si)} MPa. The thin-wall formula pr<sub>i</sub>/t gives only the average of ${g((v.p * r.a) / v.t)} MPa.`,
    `At r = r<sub>o</sub>, σ = 2pr<sub>i</sub>²/(r<sub>o</sub>² − r<sub>i</sub>²) = 2(${v.p})(${r.a})²/${r.k} = ${say(r.so)} MPa. It is always lower than the stress at the inside by the pressure p.`,
    `Set p(r<sub>o</sub>² + r<sub>i</sub>²)/(r<sub>o</sub>² − r<sub>i</sub>²) = ${v.S}. Then r<sub>o</sub> = r<sub>i</sub>√[(${v.S} + ${v.p})/(${v.S} − ${v.p})] = ${r.a}(${g(r.bm / r.a)}) = ${g(r.bm)} mm, and t = ${g(r.bm)} − ${r.a} = ${say(r.tm)} mm.`,
  ],

  refs: ['Strength of materials: thick-walled cylinders'],

  // Hand-solved: 50 and 80 mm, 40 MPa: 40(8900)/3900 = 91.282; 51.282; 120 MPa: 50(sqrt 2 - 1) = 20.711.
  reference_instance: { vars: { di: 100, t: 30, p: 40, S: 120 }, answers: ['91.3', '51.3', '20.7'] },

  status: 'verified',
  bank_version: null,
};
