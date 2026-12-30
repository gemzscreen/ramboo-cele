// PSAD-RC-TSTEEL-001 — t-beam with a large moment: strength of the flange alone, stress block, steel needed.
// Situation. Original scenario and wording (ROADMAP §3).
import { teeSteel } from '../../../js/models/teeSteel.js';
import { figTeeSteel } from '../../../js/figures/wedgesAndPanels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-RC-TSTEEL-001',
  subject: 'PSAD',
  topic: 'Reinforced Concrete Beams and Columns',
  topic_id: 'psad.reinforced-concrete-beams-and-columns',
  subtopic_id: 'psad.reinforced-concrete-beams-and-columns.t-beams',
  archetype: 'T-beam with a large moment: strength of the flange alone, stress block, steel needed',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    Mu: { min: 500, max: 1800, step: 20, unit: 'kN·m' },
    bf: { min: 600, max: 1000, step: 50, unit: 'mm' },
    hf: { min: 80, max: 120, step: 10, unit: 'mm' },
    bw: { min: 300, max: 400, step: 50, unit: 'mm' },
    d: { min: 480, max: 650, step: 10, unit: 'mm' },
    fc: { min: 21, max: 28, step: 7, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the block goes at least 20 mm into the web, and the steel fits in the web', test: (v) => { let r; try { r = teeSteel(v); } catch { return false; } return r.a >= v.hf + 20 && r.As <= 0.03 * v.bw * v.d; } },
  ],

  stem: 'A girder in a bus terminal is cast together with the floor slab. It must resist a factored moment of {Mu:comma} kN·m that puts the slab in compression. The effective flange width is {bf} mm, the slab is {hf} mm thick, the web is {bw} mm wide, and the effective depth is {d} mm. f′<sub>c</sub> = {fc} MPa and f<sub>y</sub> = 420 MPa. The section is tension-controlled, so φ = 0.90. Neglect any compression steel.',

  figure: figTeeSteel,
  model: teeSteel,
  live: null,

  items: [
    {
      ask: 'What design moment can the section reach while its rectangular stress block stays just within the flange?',
      pick: 'Mf', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Mf / 0.9 },
        { name: 'usedWholeDepth', value: (v, r) => (0.9 * 0.85 * v.fc * v.bf * v.hf * v.d) / 1e6 },
        { name: 'usedOverhangsOnly', value: (v, r) => (0.9 * r.Cf * (v.d - v.hf / 2)) / 1000 },
        { name: 'usedWebWidth', value: (v, r) => (0.9 * 0.85 * v.fc * v.bw * v.hf * (v.d - v.hf / 2)) / 1e6 },
        { name: 'leftOutBlockFactor', value: (v, r) => r.Mf / 0.85 },
        { name: 'subtractedWholeFlange', value: (v, r) => (0.9 * 0.85 * v.fc * v.bf * v.hf * (v.d - v.hf)) / 1e6 },
      ],
    },
    {
      ask: 'Determine the depth of the rectangular stress block at the factored moment.',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'tookRectangle', value: (v, r) => v.d - Math.sqrt(v.d * v.d - (2e6 * v.Mu) / (0.9 * 0.85 * v.fc * v.bf)) },
        { name: 'leftOutPhi', value: (v, r) => v.d - Math.sqrt(v.d * v.d - (2 * (v.Mu * 1e6 - 1000 * r.Cf * (v.d - v.hf / 2))) / (0.85 * v.fc * v.bw)) },
        { name: 'gaveNeutralAxis', value: (v, r) => r.c },
        { name: 'gaveFlangeThickness', value: (v, r) => v.hf },
        { name: 'leftOutHalfOfBlock', value: (v, r) => (1e6 * r.Mw) / (0.85 * v.fc * v.bw * v.d) },
        { name: 'addedFlange', value: (v, r) => r.a + v.hf },
        { name: 'usedWebOnly', value: (v, r) => v.d - Math.sqrt(v.d * v.d - (2e6 * v.Mu) / (0.9 * 0.85 * v.fc * v.bw)) },
      ],
      valid: (x) => x > 10,
    },
    {
      ask: 'Determine the area of tension steel that the moment needs.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'leftOutOverhangs', value: (v, r) => (0.85 * v.fc * v.bw * r.a) / 420 },
        { name: 'leftOutWeb', value: (v, r) => (1000 * r.Cf) / 420 },
        { name: 'usedFlangeWidthForWholeBlock', value: (v, r) => (0.85 * v.fc * v.bf * r.a) / 420 },
        { name: 'usedLeverOfFlange', value: (v, r) => (v.Mu * 1e6) / (0.9 * 420 * (v.d - v.hf / 2)) },
        { name: 'leftOutPhi', value: (v, r) => 0.9 * r.As },
        { name: 'usedLeverOfBlock', value: (v, r) => (v.Mu * 1e6) / (0.9 * 420 * (v.d - r.a / 2)) },
        { name: 'usedFlangeForceOnly', value: (v, r) => (0.85 * v.fc * v.bf * v.hf) / 420 },
      ],
    },
  ],

  solution: (v, r) => [
    `Block just as deep as the flange: 0.90(0.85)(${v.fc})(${v.bf})(${v.hf})(${v.d} − ${v.hf / 2})/10⁶ = ${say(r.Mf)} kN·m. This is less than ${v.Mu} kN·m, so the block goes down into the web.`,
    `Overhangs: C<sub>f</sub> = 0.85(${v.fc})(${v.bf} − ${v.bw})(${v.hf})/1000 = ${g(r.Cf)} kN, with a nominal moment of ${g((r.Cf * (v.d - v.hf / 2)) / 1000)} kN·m.`,
    `Left for the web: ${v.Mu}/0.90 − ${g((r.Cf * (v.d - v.hf / 2)) / 1000)} = ${g(r.Mw)} kN·m = 0.85(${v.fc})(${v.bw})a(${v.d} − a/2)/10⁶, so a = ${say(r.a)} mm.`,
    `Steel: A<sub>s</sub> = [${g(r.Cf)} + ${g((0.85 * v.fc * v.bw * r.a) / 1000)}](1000)/420 = ${say(r.As)} mm².`,
    `Check: c = ${g(r.c)} mm is not more than 0.375d = ${g(0.375 * v.d)} mm, so the strain in the steel is at least 0.005.`,
  ],

  refs: ['NSCP 2015 Section 406.3.2 (effective flange width of T-beams)', 'NSCP 2015 Section 422.2.2 (rectangular stress block)', 'NSCP 2015 Table 421.2.2 (φ)'],

  // Hand-solved: 0.9(17.85)(800)(100)(500) = 642.6; C_f = 892.5; 760/0.9 − 446.25 = 398.19 = 5355a(550 − a/2): a = 550 − √(302,500 − 148,718) = 157.85; (892.5 + 845.28)/0.42 = 4138.
  reference_instance: { vars: { Mu: 760, bf: 800, hf: 100, bw: 300, d: 550, fc: 21 }, answers: ['643', '158', '4140'] },

  status: 'verified',
  bank_version: null,
};
