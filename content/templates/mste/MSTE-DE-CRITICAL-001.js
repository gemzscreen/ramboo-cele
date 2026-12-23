// MSTE-DE-CRITICAL-001 — critically damped motion: door with a closer.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { doorCloser } from '../../../js/models/doorCloser.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-DE-CRITICAL-001',
  subject: 'MSTE',
  topic: 'Differential Equations',
  topic_id: 'mste.differential-equations',
  subtopic_id: 'mste.differential-equations.second-order-linear',
  archetype: 'Critically damped motion: door with a closer',
  format: 'single',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    x0: { min: 60, max: 90, step: 5, unit: '°' },
    w: { min: 0.6, max: 2, step: 0.1, unit: '/s' },
    t: { min: 1, max: 4, step: 0.5, unit: 's' },
  },
  constraints: [
    { rule: 'the door is still open by 5° or more', test: (v) => { let r; try { r = doorCloser(v); } catch { return false; } return r.x >= 5; } },
    { rule: 'it has moved', test: (v) => { let r; try { r = doorCloser(v); } catch { return false; } return r.share <= 0.85; } },
  ],

  stem: 'A door with a closer is held open at {x0}° and let go from rest. Its angle x follows x″ + 2ωx′ + ω²x = 0 with ω = {w} per second, so it closes without swinging past the frame.',

  figure: null,
  model: doorCloser,
  live: null,

  items: [
    {
      ask: 'At what angle is the door {t} s later?',
      pick: 'x', unit: '°', sig: 3,
      distractors: [
        { name: 'leftOutSecondTerm', value: (v, r) => v.x0 * Math.exp(-v.w * v.t) },
        { name: 'usedSecondTermOnly', value: (v, r) => v.x0 * v.w * v.t * Math.exp(-v.w * v.t) },
        { name: 'usedMinusSign', value: (v, r) => v.x0 * Math.abs(1 - v.w * v.t) * Math.exp(-v.w * v.t) },
        { name: 'usedTimeForSecondTerm', value: (v, r) => v.x0 * (1 + v.t) * Math.exp(-v.w * v.t) },
        { name: 'usedHalfConstant', value: (v, r) => v.x0 * (1 + (v.w * v.t) / 2) * Math.exp((-v.w * v.t) / 2) },
        { name: 'gaveAngleClosed', value: (v, r) => v.x0 - r.x },
      ],
      valid: (x, v) => x > 0.5 && x < v.x0,
    },
  ],

  solution: (v, r) => [
    `The equation m² + 2ωm + ω² = 0 has the double root m = −${v.w}, so x = (C<sub>1</sub> + C<sub>2</sub>t)e<sup>−${v.w}t</sup>.`,
    `At t = 0: x = ${v.x0} gives C<sub>1</sub> = ${v.x0}. Starting from rest, C<sub>2</sub> = ωC<sub>1</sub> = ${g(v.w * v.x0)}.`,
    `x = [${v.x0} + ${g(v.w * v.x0)}(${v.t})]e<sup>−${g(v.w * v.t)}</sup> = ${say(r.x)}°.`,
  ],

  refs: ['Differential equations: repeated root of the characteristic equation'],

  // Hand-solved: 80(1 + 3)e⁻³ = 15.9.
  reference_instance: { vars: { x0: 80, w: 1.5, t: 2 }, answers: ['15.9'] },

  status: 'verified',
  bank_version: null,
};
