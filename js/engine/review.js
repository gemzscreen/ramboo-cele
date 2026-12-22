// Draft review: the hand-solved instance of a template, and the reviewer's
// decisions. Decisions stay in this browser until they are exported.
import { buildInstance } from './generator.js';
import { createRng } from './rng.js';

const KEY = 'ramboo-cele.review.v1';
export const DECISIONS = ['approve', 'fix'];

// The template built on its reference values, with each computed answer set
// beside the hand-solved one.
export function referenceCheck(template) {
  const { vars, answers } = template.reference_instance;
  const instance = buildInstance(template, createRng(1), vars);
  const rows = instance.items.map((item, i) => ({
    ask: item.ask, unit: item.unit, computed: item.answerText, hand: answers[i], agrees: item.answerText === answers[i],
  }));
  return { instance, rows };
}

// Changes when anything a reviewer sees changes, so a decision made on an
// older wording, key, solution or value range is not carried over silently.
export function fingerprint(template) {
  const { instance } = referenceCheck(template);
  const text = JSON.stringify([
    template.stem, template.vars, template.constraints.map((c) => c.rule), template.refs,
    instance.items.map((i) => [i.ask, i.unit, i.choices.map((c) => [c.text, c.mistake])]), instance.solution,
    null, // the figure is tracked apart, by figurePrint
  ]);
  return hash(text);
}

// The drawing on the hand-solved values, or null. Kept apart from the text so
// that adding a figure asks for a look at it without undoing the decision.
export const figurePrint = (t) => (t.figure ? hash(t.figure(t.reference_instance.vars)) : null);

function hash(text) {
  let h = 0x811c9dc5; // FNV-1a
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
}

export function createReviewStore(backend, templates, appVersion) {
  const drafts = templates.filter((t) => t.status === 'draft');
  const prints = new Map(drafts.map((t) => [t.id, fingerprint(t)]));
  const figures = new Map(drafts.map((t) => [t.id, figurePrint(t)]));
  let persistent = true;
  let entries = {};
  try {
    const saved = JSON.parse(backend.getItem(KEY));
    if (saved && saved.version === 1 && saved.entries && typeof saved.entries === 'object') entries = saved.entries;
  } catch { /* nothing saved, or unreadable: start clean */ }

  function save() {
    try { backend.setItem(KEY, JSON.stringify({ version: 1, entries })); persistent = true; } catch { persistent = false; }
  }

  // decision: 'approve' | 'fix' | null; stale: decided on an older version;
  // newFigure: the figure was added or redrawn after the decision.
  function get(id) {
    const e = Object.hasOwn(entries, id) ? entries[id] : null;
    if (!e || !DECISIONS.includes(e.decision)) return { decision: null, note: String(e?.note ?? ''), stale: false, newFigure: false };
    const stale = e.fingerprint !== prints.get(id);
    return { decision: stale ? null : e.decision, note: String(e.note ?? ''), stale, newFigure: !stale && (e.figure ?? null) !== figures.get(id) };
  }

  return {
    drafts,
    get,
    decide(id, decision) {
      entries[id] = { decision, note: get(id).note, fingerprint: prints.get(id), figure: figures.get(id) };
      save();
    },
    setNote(id, note) {
      entries[id] = { ...(entries[id] || { decision: null }), note };
      save();
    },
    counts() {
      const all = drafts.map((t) => get(t.id).decision);
      const approve = all.filter((d) => d === 'approve').length;
      const fix = all.filter((d) => d === 'fix').length;
      return { total: drafts.length, approve, fix, left: drafts.length - approve - fix };
    },
    // Decided drafts only, plus any note left on an undecided one.
    exportData(at) {
      const rows = drafts.map((t) => ({ id: t.id, fingerprint: prints.get(t.id), ...get(t.id) }));
      return {
        app: 'ramboo-cele',
        kind: 'draft-review',
        app_version: appVersion,
        exported_at: new Date(at).toISOString(),
        decisions: rows.filter((r) => r.decision || r.note.trim())
          .map((r) => ({ id: r.id, decision: r.decision ?? 'undecided', note: r.note.trim(), fingerprint: r.fingerprint, new_figure_not_seen: r.newFigure })),
        not_reviewed: rows.filter((r) => !r.decision).map((r) => r.id),
      };
    },
    get persistent() { return persistent; },
  };
}
