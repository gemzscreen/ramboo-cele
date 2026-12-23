// Template engine: turns a template (content/templates/**) into a concrete
// problem instance. Deterministic for a given rng.
import { formatAnswer, nearRoundingBoundary } from './format.js';
import { isConcept, buildConcept } from './concept.js';

export const CHOICES_PER_ITEM = 4;
// Two choices closer than this (relative) are treated as the same number, so
// a rounding slip can never land on a wrong choice.
export const MIN_CHOICE_GAP = 0.02;
const MAX_SAMPLE_TRIES = 2000;
// Used only when an item's named mistakes cannot supply three well-separated
// wrong choices for a particular set of values. Stage 3 limits how often.
const FALLBACK_FACTORS = [0.8, 1.25, 0.6, 1.5, 0.9, 1.1];
export const FALLBACK_MISTAKE = 'arithmeticSlip';

// A value set is usable when it meets the template's constraints and none of
// its keyed answers sits on a rounding boundary (where the last digit shown
// would depend on how the solver rounded along the way).
export function isUsable(template, vars) {
  if (!template.constraints.every((c) => c.test(vars))) return false;
  const result = template.model(vars);
  return template.items.every((item) => !nearRoundingBoundary(result[item.pick], item.sig));
}

// Every value a variable can take.
export function gridOf(spec) {
  const steps = Math.round((spec.max - spec.min) / spec.step);
  return Array.from({ length: steps + 1 }, (_, k) => Number((spec.min + k * spec.step).toFixed(6)));
}

// Every usable combination of variable values, or null when there are more
// than `limit` grid points (the harness then falls back to random sampling).
export function allVarSets(template, limit = 300000) {
  const names = Object.keys(template.vars);
  const axes = names.map((n) => gridOf(template.vars[n]));
  if (axes.reduce((n, axis) => n * axis.length, 1) > limit) return null;
  let sets = [{}];
  axes.forEach((axis, i) => { sets = sets.flatMap((set) => axis.map((value) => ({ ...set, [names[i]]: value }))); });
  return sets.filter((vars) => isUsable(template, vars));
}

export function sampleVars(template, rng) {
  for (let attempt = 0; attempt < MAX_SAMPLE_TRIES; attempt++) {
    const vars = {};
    for (const [name, spec] of Object.entries(template.vars)) {
      const steps = Math.round((spec.max - spec.min) / spec.step);
      const k = Math.floor(rng() * (steps + 1));
      vars[name] = Number((spec.min + k * spec.step).toFixed(6));
    }
    if (isUsable(template, vars)) return vars;
  }
  throw new Error(`${template.id}: no usable variable set in ${MAX_SAMPLE_TRIES} tries`);
}

// Ways a stem can print a variable: {C:pesos} for a value held in thousands of
// pesos, {s:plusOne} for the factor 1 + s/100, {F:comma} for a whole number with commas,
// {b:mm} for a level or rod reading in meters to the millimeter, {g:signed} for a true minus sign,
// {a:term} for a coefficient inside an equation: + 3, − 3, or only the sign for 1.
const STEM_FORMATS = {
  pesos: (x) => (x * 1000).toLocaleString('en-US'),
  comma: (x) => x.toLocaleString('en-US'),
  cm: (x) => x.toFixed(2),
  mm: (x) => x.toFixed(3),
  term: (x) => `${x < 0 ? '−' : '+'} ${Math.abs(x) === 1 ? '' : Math.abs(x)}`,
  signed: (x) => String(x).replace('-', '−'),
  plusOne: (x) => String(Number((1 + x / 100).toFixed(4))),
};

export function fillStem(stem, vars) {
  return stem.replace(/\{(\w+)(?::(\w+))?\}/g, (match, name, format) => {
    if (!(name in vars)) throw new Error(`stem uses unknown variable {${name}}`);
    if (format && !STEM_FORMATS[format]) throw new Error(`stem uses unknown format {${name}:${format}}`);
    return format ? STEM_FORMATS[format](vars[name]) : String(vars[name]);
  }).replace(/\b([Aa]) (?=(?:<mark>)?(?:8|1[18](?!\d)))/g, '$1n '); // an 8 mm gap, an 800 L tank, an 18 V battery
}

function tooClose(x, y) {
  return Math.abs(x - y) <= MIN_CHOICE_GAP * Math.max(Math.abs(x), Math.abs(y));
}

function shuffle(list, rng) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Keeps three wrong choices. How many of them are smaller than the answer is drawn
// at random from what the named mistakes allow, so its rank tells a guesser little.
function spreadChoices(wrong, correct, rng) {
  const wanted = CHOICES_PER_ITEM - 1;
  const below = shuffle(wrong.filter((w) => w.value < correct), rng);
  const above = shuffle(wrong.filter((w) => w.value > correct), rng);
  const least = Math.max(0, wanted - above.length); const most = Math.min(wanted, below.length);
  const count = least + Math.floor(rng() * (most - least + 1));
  return [...below.slice(0, count), ...above.slice(0, wanted - count)];
}

function buildItem(template, item, vars, result, rng) {
  const correct = result[item.pick];
  if (!Number.isFinite(correct)) throw new Error(`${template.id}: model value "${item.pick}" is not a finite number`);

  const picked = [{ value: correct, text: formatAnswer(correct, item), correct: true }];
  const tryAdd = (value, mistake, fallback) => {
    if (!Number.isFinite(value) || value <= 0) return;
    if (item.valid && !item.valid(value, vars, result)) return; // e.g. a distance beyond the span
    const text = formatAnswer(value, item);
    if (picked.some((p) => p.text === text || tooClose(p.value, value))) return;
    picked.push({ value, text, correct: false, mistake, ...(fallback ? { fallback: true } : {}) });
  };
  // Distractors are named common mistakes; one is skipped when it lands on (or too
  // near) a choice already there. Three are then kept, so that the answer is not
  // always, say, the largest of the four choices.
  for (const d of item.distractors) tryAdd(d.value(vars, result), d.name, false);
  if (picked.length > CHOICES_PER_ITEM) picked.splice(1, picked.length, ...spreadChoices(picked.slice(1), correct, rng));
  for (const factor of FALLBACK_FACTORS) {
    if (picked.length === CHOICES_PER_ITEM) break;
    tryAdd(correct * factor, FALLBACK_MISTAKE, true);
  }
  if (picked.length < CHOICES_PER_ITEM) {
    throw new Error(`${template.id}: "${item.ask}" has only ${picked.length} distinct choices for ${JSON.stringify(vars)}`);
  }

  const choices = shuffle(picked, rng);
  return {
    ask: fillStem(item.ask, vars),
    unit: item.unit,
    choices,
    answerIndex: choices.findIndex((c) => c.correct),
    answerText: picked[0].text,
  };
}

// Pass `vars` to build a specific instance (e.g. the reference instance);
// omit it to sample one.
export function buildInstance(template, rng, vars = sampleVars(template, rng)) {
  if (isConcept(template)) return buildConcept(template, vars, (list) => shuffle(list, rng));
  const result = template.model(vars);
  return {
    templateId: template.id,
    vars,
    result,
    stem: fillStem(template.stem, vars),
    items: template.items.map((item) => buildItem(template, item, vars, result, rng)),
    solution: template.solution(vars, result),
  };
}
