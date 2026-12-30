// PSAD-STEEL-FILLEDPIPE-001 — concrete-filled pipe as a composite column: squash load, buckling load, design strength.
// Situation. Original scenario and wording (ROADMAP §3).
import { filledPipe } from '../../../js/models/filledPipe.js';
import { figFilledPipe } from '../../../js/figures/hooksAndRails.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-FILLEDPIPE-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.compression-members',
  archetype: 'Concrete-filled pipe as a composite column: squash load, buckling load, design strength',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 160, max: 360, step: 10, unit: 'mm' },
    t: { min: 6, max: 12, step: 1, unit: 'mm' },
    Fy: { min: 248, max: 345, step: 97, unit: 'MPa' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
    KL: { min: 3, max: 6.5, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'a common concrete', test: (v) => [21, 24, 28, 35].includes(v.fc) },
    { rule: 'the wall is compact', test: (v) => v.D / v.t <= 30000 / v.Fy && v.D / v.t >= 20 },
    { rule: 'buckling matters', test: (v) => { let r; try { r = filledPipe(v); } catch { return false; } return r.Pe >= 1.2 * r.Po && r.Pe <= 4 * r.Po; } },
  ],

  stem: 'A steel pipe filled with concrete serves as a column. Its outside diameter is {D} mm, its wall is {t} mm thick, and there are no bars in the concrete. F<sub>y</sub> = {Fy} MPa, f′<sub>c</sub> = {fc} MPa, E<sub>s</sub> = 200 000 MPa and E<sub>c</sub> = 4700√f′<sub>c</sub>. The effective length is {KL} m, and the wall is compact. Use P<sub>no</sub> = F<sub>y</sub>A<sub>s</sub> + 0.95f′<sub>c</sub>A<sub>c</sub> and EI<sub>eff</sub> = E<sub>s</sub>I<sub>s</sub> + C₃E<sub>c</sub>I<sub>c</sub>, with C₃ = 0.6 + 2A<sub>s</sub>/(A<sub>c</sub> + A<sub>s</sub>), but not more than 0.9.',

  figure: figFilledPipe,
  model: filledPipe,
  live: null,

  items: [
    {
      ask: 'Determine the strength P<sub>no</sub> of the short column, without buckling.',
      pick: 'Po', unit: 'kN', sig: 3,
      distractors: [
        { name: 'steelOnly', value: (v, r) => (v.Fy * r.As) / 1000 },
        { name: 'coefficient85', value: (v, r) => (v.Fy * r.As + 0.85 * v.fc * r.Ac) / 1000 },
        { name: 'grossConcrete', value: (v, r) => (v.Fy * r.As + 0.95 * v.fc * (r.Ac + r.As)) / 1000 },
        { name: 'oneWall', value: (v, r) => (v.Fy * ((Math.PI / 4) * (v.D ** 2 - (v.D - v.t) ** 2)) + 0.95 * v.fc * (Math.PI / 4) * (v.D - v.t) ** 2) / 1000 },
        { name: 'withPhi', value: (v, r) => 0.75 * r.Po },
        { name: 'concreteOnly', value: (v, r) => (0.95 * v.fc * r.Ac) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Po) >= 0.02 * r.Po,
    },
    {
      ask: 'Determine the elastic buckling load P<sub>e</sub>.',
      pick: 'Pe', unit: 'kN', sig: 3,
      distractors: [
        { name: 'steelOnly', value: (v, r) => (Math.PI ** 2 * 200000 * r.Is) / (v.KL ** 2 * 1e9) },
        { name: 'leftOutC3', value: (v, r) => (Math.PI ** 2 * (200000 * r.Is + r.Ec * r.Ic)) / (v.KL ** 2 * 1e9) },
        { name: 'allSteel', value: (v, r) => (Math.PI ** 2 * 200000 * (r.Is + r.Ic)) / (v.KL ** 2 * 1e9) },
        { name: 'halfLength', value: (v, r) => 4 * r.Pe },
        { name: 'piNotSquared', value: (v, r) => r.Pe / Math.PI },
        { name: 'concreteOnly', value: (v, r) => (Math.PI ** 2 * r.C3 * r.Ec * r.Ic) / (v.KL ** 2 * 1e9) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Pe) >= 0.02 * r.Pe,
    },
    {
      ask: 'Determine the design strength φP<sub>n</sub> with φ = 0.75. Use P<sub>n</sub> = P<sub>no</sub>(0.658)<sup>P<sub>no</sub>/P<sub>e</sub></sup> if P<sub>no</sub>/P<sub>e</sub> is 2.25 or less.',
      pick: 'F', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noBuckling', value: (v, r) => 0.75 * r.Po },
        { name: 'leftOutPhi', value: (v, r) => r.Pn },
        { name: 'phiNine', value: (v, r) => 0.9 * r.Pn },
        { name: 'inverted', value: (v, r) => 0.75 * r.Po * 0.658 ** (r.Pe / r.Po) },
        { name: 'elastic', value: (v, r) => 0.75 * 0.877 * r.Pe },
        { name: 'phiSixFive', value: (v, r) => 0.65 * r.Pn },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
  ],

  solution: (v, r) => [
    `The concrete has a diameter of ${v.D} − 2(${v.t}) = ${r.i} mm. A<sub>c</sub> = ${g(r.Ac)} mm² and A<sub>s</sub> = ${g(r.As)} mm². P<sub>no</sub> = [${v.Fy}(${g(r.As)}) + 0.95(${v.fc})(${g(r.Ac)})]/1000 = ${say(r.Po)} kN.`,
    `I<sub>s</sub> = ${g(r.Is / 1e6)} × 10⁶ mm⁴ and I<sub>c</sub> = ${g(r.Ic / 1e6)} × 10⁶ mm⁴. C₃ = 0.6 + 2(${g(r.As)})/(${g(r.Ac + r.As)}) = ${g(0.6 + (2 * r.As) / (r.Ac + r.As))}${r.C3 === 0.9 ? ', so 0.9 is used' : ''}. E<sub>c</sub> = ${g(r.Ec)} MPa. EI<sub>eff</sub> = ${g(r.EI / 1e9)} kN·m². P<sub>e</sub> = π²(${g(r.EI / 1e9)})/${v.KL}² = ${say(r.Pe)} kN.`,
    `P<sub>no</sub>/P<sub>e</sub> = ${g(r.Po / r.Pe)}, which is less than 2.25. P<sub>n</sub> = ${g(r.Po)}(0.658)<sup>${g(r.Po / r.Pe)}</sup> = ${g(r.Pn)} kN, and φP<sub>n</sub> = 0.75(${g(r.Pn)}) = ${say(r.F)} kN. The concrete also keeps the thin wall from buckling inward.`,
  ],

  refs: ['NSCP 2015, Section 509: filled composite members'],

  // Hand-solved: As = 4825.5, Ac = 26 590 mm2; 1196.7 + 707.3 = 1904 kN; EI and Pe from the two rings.
  reference_instance: { vars: { D: 200, t: 8, Fy: 248, fc: 28, KL: 4.2 }, answers: ['1900', '3200', '1110'] },

  status: 'verified',
  bank_version: null,
};
