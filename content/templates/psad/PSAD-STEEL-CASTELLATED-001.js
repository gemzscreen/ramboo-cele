// PSAD-STEEL-CASTELLATED-001 — castellated beam: moment of inertia at a hole, bending stress, shear stress in the welded web.
// Situation. Original scenario and wording (ROADMAP §3).
import { castellatedBeam } from '../../../js/models/castellatedBeam.js';
import { figCastellated } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-CASTELLATED-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Castellated beam: moment of inertia at a hole, bending stress, shear stress in the welded web',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    d: { min: 300, max: 600, step: 10, unit: 'mm' },
    bf: { min: 140, max: 240, step: 10, unit: 'mm' },
    tf: { min: 10, max: 20, step: 1, unit: 'mm' },
    tw: { min: 7, max: 12, step: 1, unit: 'mm' },
    a: { min: 120, max: 240, step: 10, unit: 'mm' },
    e: { min: 70, max: 160, step: 10, unit: 'mm' },
    M: { min: 80, max: 600, step: 10, unit: 'kN·m' },
    V: { min: 30, max: 160, step: 5, unit: 'kN' },
  },
  constraints: [
    { rule: 'common proportions', test: (v) => v.a >= 0.4 * v.d && v.a <= 0.5 * v.d && v.bf >= 0.4 * v.d && v.bf <= 0.55 * v.d && v.tf >= 1.4 * v.tw && v.e >= 0.5 * v.a && v.e <= 0.75 * v.a },
    { rule: 'the stresses are allowed', test: (v) => { let r; try { r = castellatedBeam(v); } catch { return false; } return r.s >= 70 && r.s <= 160 && r.tau >= 35 && r.tau <= 95; } },
  ],

  stem: 'A rolled I-beam is {d} mm deep. Its flanges are {bf} mm by {tf} mm and its web is {tw} mm thick. The web is cut along a zigzag line that is {a} mm high. The two halves are moved by half a wave and welded together again, so the new beam is deeper by {a} mm and has six-sided holes twice as high as the cut. The slanted cuts make 60° with the axis of the beam, and the straight parts of the cut, where the web is welded, are {e} mm long. At one hole the moment is {M} kN·m and the shear is {V} kN. Neglect the fillets of the beam.',

  figure: figCastellated,
  model: castellatedBeam,
  live: null,

  items: [
    {
      ask: 'Determine the moment of inertia of the new beam at the middle of a hole.',
      pick: 'I', unit: '× 10⁶ mm⁴', sig: 3,
      distractors: [
        { name: 'noHole', value: (v, r) => r.I + (v.tw * (2 * v.a) ** 3) / 12e6 },
        { name: 'smallHole', value: (v, r) => r.I + (v.tw * (8 - 1) * v.a ** 3) / 12e6 },
        { name: 'oldBeam', value: (v, r) => (v.bf * v.d ** 3 - (v.bf - v.tw) * (v.d - 2 * v.tf) ** 3) / 12e6 },
        { name: 'flangesOnly', value: (v, r) => (v.bf * v.tf * (r.dg - v.tf) ** 2) / 2e6 },
        { name: 'fullDepthFlanges', value: (v, r) => (v.bf * v.tf * r.dg ** 2) / 2e6 },
        { name: 'deeperByTwo', value: (v, r) => (v.bf * (v.d + 2 * v.a) ** 3 - (v.bf - v.tw) * (v.d + 2 * v.a - 2 * v.tf) ** 3 - v.tw * (2 * v.a) ** 3) / 12e6 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.I) >= 0.02 * r.I,
    },
    {
      ask: 'Determine the bending stress in the outer face of the flange at this hole. Leave out the local bending of the parts above and below the hole.',
      pick: 's', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'oldDepth', value: (v, r) => (v.M * v.d) / 2 / r.I },
        { name: 'oldBeam', value: (v, r) => (v.M * v.d) / 2 / ((v.bf * v.d ** 3 - (v.bf - v.tw) * (v.d - 2 * v.tf) ** 3) / 12e6) },
        { name: 'wholeDepth', value: (v, r) => 2 * r.s },
        { name: 'leverArm', value: (v, r) => (1000 * v.M * 1000) / (r.z * v.bf * v.tf) },
        { name: 'halfHole', value: (v, r) => (v.M * v.a) / r.I },
        { name: 'noHole', value: (v, r) => (v.M * r.dg) / 2 / (r.I + (v.tw * (2 * v.a) ** 3) / 12e6) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.s) >= 0.02 * r.s,
    },
    {
      ask: 'Between two holes the horizontal shear passes through the short weld in the web. Determine the average shear stress there. The shear is nearly the same at both holes.',
      pick: 'tau', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'wholeWeb', value: (v, r) => (1000 * v.V) / (r.dg * v.tw) },
        { name: 'weldOnly', value: (v, r) => (1000 * v.V) / (v.e * v.tw) },
        { name: 'noSlant', value: (v, r) => (4000 * v.V * v.e) / (2 * r.z * v.e * v.tw) },
        { name: 'halfWave', value: (v, r) => r.tau / 2 },
        { name: 'oldDepth', value: (v, r) => (r.tau * r.z) / v.d },
        { name: 'fortyFive', value: (v, r) => (1000 * v.V * 2 * (v.e + v.a)) / (r.z * v.e * v.tw) },
        { name: 'teeOnly', value: (v, r) => (1000 * v.V) / (2 * v.tw * (r.st + v.tf)) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.tau) >= 0.03 * r.tau,
    },
  ],

  solution: (v, r) => [
    `The new depth is ${v.d} + ${v.a} = ${r.dg} mm, and the hole is 2(${v.a}) = ${2 * v.a} mm high. I = [${v.bf}(${r.dg})³ − ${v.bf - v.tw}(${r.dg - 2 * v.tf})³ − ${v.tw}(${2 * v.a})³]/12 = ${say(r.I)} × 10⁶ mm⁴. The hole takes away little, because the web near the middle adds little to I.`,
    `σ = Mc/I = ${v.M} × 10⁶(${r.dg / 2})/(${g(r.I)} × 10⁶) = ${say(r.s)} MPa. The same steel, only cut and welded, now has a much deeper section.`,
    `One wave is 2(${v.e} + ${v.a}/tan 60°) = ${g(r.p)} mm long. The part above a hole is a tee with a web of ${g(r.st)} mm. Its centroid is ${g(r.yc)} mm from the outer face, so the forces in the two tees are ${r.dg} − 2(${g(r.yc)}) = ${g(r.z)} mm apart. From one hole to the next the moment changes by V times the wave, so the force in a tee changes by ${v.V}(${g(r.p)})/${g(r.z)} = ${g(r.H)} kN. The weld carries this force: τ = ${g(1000 * r.H)}/[${v.e}(${v.tw})] = ${say(r.tau)} MPa.`,
  ],

  refs: ['Structural steel design: beams with web openings'],

  // Hand-solved: as the model: 614.444; 250(300)/614.444 = 122.062; 80 kN: 80 000(480.940)/(562.922 x 1250) = 54.680.
  reference_instance: { vars: { d: 400, bf: 200, tf: 15, tw: 10, a: 200, e: 125, M: 250, V: 80 }, answers: ['614', '122', '54.7'] },

  status: 'verified',
  bank_version: null,
};
