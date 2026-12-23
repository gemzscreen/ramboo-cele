// Concept types: definition and judgement questions, whose choices are words and
// not numbers. A concept type is an ordinary template with one value, k, the
// number of the question in its list, so sets, saving, mistakes and the
// avoid-repeat rule treat it like any other type.
//   questions  [question, right answer, [three or more wrong answers], why]
export const WRONG_CONCEPT = 'otherConcept';

export const isConcept = (template) => template.kind === 'concept';

export function conceptType({ questions, ...meta }) {
  return {
    ...meta, kind: 'concept', format: 'single', difficulty: 1, questions,
    vars: { k: { min: 0, max: questions.length - 1, step: 1, unit: '' } },
    constraints: [], figure: null, live: null, items: [], bank_version: null,
    model: ({ k }) => ({ k }),
  };
}

// The question, with three wrong answers and the right one in random order.
export function buildConcept(template, vars, shuffle) {
  const [question, right, wrong, why] = template.questions[vars.k];
  const choices = shuffle([
    { text: right, correct: true },
    ...shuffle(wrong).slice(0, 3).map((text) => ({ text, correct: false, mistake: WRONG_CONCEPT })),
  ]);
  return {
    templateId: template.id, vars, result: { k: vars.k }, stem: '',
    items: [{ ask: question, unit: '', choices, answerIndex: choices.findIndex((c) => c.correct), answerText: right }],
    solution: [`<b>${right}.</b>`, why],
  };
}
