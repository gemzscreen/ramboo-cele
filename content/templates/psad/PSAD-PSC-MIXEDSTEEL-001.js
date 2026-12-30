// PSAD-PSC-MIXEDSTEEL-001 — prestressed beam with ordinary bars too: stress block, design moment, design moment without the bars.
// Situation. Original scenario and wording (ROADMAP §3).
import { mixedSteel } from '../../../js/models/mixedSteel.js';
import { figMixedSteel } from '../../../js/figures/gearsAndTowers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-MIXEDSTEEL-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.flexural-strength',
  archetype: 'Prestressed beam with ordinary bars too: stress block, design moment, design moment without the bars',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 250, max: 450, step: 25, unit: 'mm' },
    p: { min: 450, max: 700, step: 10, unit: 'mm' },
    S: { min: 300, max: 900, step: 20, unit: 'mm²' },
    f: { min: 1600, max: 1800, step: 10, unit: 'MPa' },
    A: { min: 400, max: 1600, step: 50, unit: 'mm²' },
    c: { min: 35, max: 50, step: 5, unit: 'MPa' },
  },
  constraints: [
    { rule: 'steel that yields well before the concrete fails', test: (v) => { let r; try { r = mixedSteel(v); } catch { return false; } return r.a <= 0.24 * v.p; } },
    { rule: 'bars that matter', test: (v) => v.A * 415 >= 0.15 * v.S * v.f },
  ],

  stem: 'A rectangular prestressed beam is {b} mm wide. Its strands, {S} mm² in all, lie {p} mm below the top and have a stress of {f} MPa when the beam reaches its strength. It also has {A} mm² of ordinary bars that yield at 415 MPa, 50 mm below the strands. The concrete has a strength of {c} MPa.',

  figure: figMixedSteel,
  model: mixedSteel,
  live: null,

  items: [
    {
      ask: 'How deep is the stress block when both steels work?',
      pick: 'a', unit: 'mm', sig: 3,
      distractors: [
        { name: 'strandsOnly', value: (v, r) => r.a0 },
        { name: 'barsOnly', value: (v, r) => r.a - r.a0 },
        { name: 'neutralAxis', value: (v, r) => r.a / (0.85 - (0.05 * (v.c - 28)) / 7) },
        { name: 'fullStrength', value: (v, r) => 0.85 * r.a },
        { name: 'barsAsStrands', value: (v, r) => ((v.S + v.A) * v.f) / (0.85 * v.c * v.b) },
        { name: 'half', value: (v, r) => r.a / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.a) >= 0.03 * r.a,
    },
    {
      ask: 'What is the design moment strength? Use φ = 0.90.',
      pick: 'M', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'phiLeftOut', value: (v, r) => r.M / 0.9 },
        { name: 'strandsOnly', value: (v, r) => r.O },
        { name: 'blockNotHalved', value: (v, r) => (0.9 * (v.S * v.f * (v.p - r.a) + 415 * v.A * (v.p + 50 - r.a))) / 1e6 },
        { name: 'blockLeftOut', value: (v, r) => (0.9 * (v.S * v.f * v.p + 415 * v.A * (v.p + 50))) / 1e6 },
        { name: 'phiTwice', value: (v, r) => 0.9 * r.M },
        { name: 'barsSubtracted', value: (v, r) => (0.9 * (v.S * v.f - 415 * v.A) * (v.p - r.a / 2)) / 1e6 },
        { name: 'barsTwice', value: (v, r) => 2 * r.M - r.O },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.M) >= 0.03 * r.M,
    },
    {
      ask: 'What would the design moment strength be without the ordinary bars? Take the same stress in the strands.',
      pick: 'O', unit: 'kN·m', sig: 3,
      distractors: [
        { name: 'oldBlock', value: (v, r) => (0.9 * v.S * v.f * (v.p - r.a / 2)) / 1e6 },
        { name: 'phiLeftOut', value: (v, r) => r.O / 0.9 },
        { name: 'barsPartOnly', value: (v, r) => r.M - r.O },
        { name: 'withBars', value: (v, r) => r.M },
        { name: 'blockNotHalved', value: (v, r) => (0.9 * v.S * v.f * (v.p - r.a0)) / 1e6 },
        { name: 'blockLeftOut', value: (v, r) => (0.9 * v.S * v.f * v.p) / 1e6 },
        { name: 'half', value: (v, r) => r.O / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.O) >= 0.03 * r.O,
    },
  ],

  solution: (v, r) => [
    `Pull of the strands: ${v.S}(${v.f}) = ${g((v.S * v.f) / 1000)} kN. Pull of the bars: ${v.A}(415) = ${g(0.415 * v.A)} kN. The concrete balances both: a = ${g((v.S * v.f) / 1000 + 0.415 * v.A)}(1000)/[0.85(${v.c})(${v.b})] = ${say(r.a)} mm.`,
    `φMₙ = 0.90[${g((v.S * v.f) / 1000)}(${v.p} − ${g(r.a / 2)}) + ${g(0.415 * v.A)}(${v.p + 50} − ${g(r.a / 2)})]/1000 = ${say(r.M)} kN·m.`,
    `Without the bars, a = ${g(r.a0)} mm and φMₙ = 0.90(${g((v.S * v.f) / 1000)})(${v.p} − ${g(r.a0 / 2)})/1000 = ${say(r.O)} kN·m. The bars add ${g(r.M - r.O)} kN·m. They also spread the cracks into many fine ones, which helps a beam with few strands.`,
  ],

  refs: ['Prestressed concrete: flexural strength with ordinary reinforcement'],

  // Hand-solved: 1192 kN/10.2 = 116.863 mm; 0.9(431.349 + 183.121) = 553.023; 0.9(860)(517.843)/1000 = 400.811.
  reference_instance: { vars: { b: 300, p: 560, S: 500, f: 1720, A: 800, c: 40 }, answers: ['117', '553', '401'] },

  status: 'verified',
  bank_version: null,
};
