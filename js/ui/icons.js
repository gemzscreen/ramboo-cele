// Line icons in the drawing style of the app, on a 24 by 24 grid.
const PATHS = {
  home: '<path d="M3 11 12 4l9 7M6 9.5V20h12V9.5M10 20v-6h4v6"/>',
  live: '<path d="M3 12h18M5 12l-2.5 5h5zM19 12l-2.5 5h5zM12 2v7M9.5 6.5 12 9.5l2.5-3"/><path d="M5 12c4 5 10 5 14 0" stroke-dasharray="2 2"/>',
  test: '<path d="M5 3h14v18H5z"/><circle cx="9" cy="8.5" r="1.7" fill="currentColor"/><circle cx="15" cy="8.5" r="1.7"/><circle cx="9" cy="15" r="1.7"/><circle cx="15" cy="15" r="1.7" fill="currentColor"/>',
  progress: '<path d="M3 3v18h18"/><path d="m6.5 16 4-5 3.5 3 6-8"/><path d="M16 6h4v4"/>',
  explore: '<path d="M12 6v15M12 6C9.5 4.2 6 4 3 4.5V19c3-.5 6.5-.3 9 2 2.5-2.3 6-2.5 9-2V4.500C18 4 14.5 4.2 12 6z"/>',
  about: '<path d="M3 4h18v16H3zM13 13h8M13 13v7"/><path d="M6.5 8h8"/>',
  terms: '<path d="M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5"/>',
  ok: '<path d="m4 12.5 5 5L20 6.5"/>',
  warn: '<path d="M12 3 22 20H2zM12 9.500v5M12 17.200v.3"/>',
  fail: '<path d="m5 5 14 14M19 5 5 19"/>',
  note: '<path d="M12 10.500V18M12 6.300v.4"/>',
};
export const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`;
