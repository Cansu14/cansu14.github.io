import { h } from './dom.js';

export function timelineView(title, entries) {
  if (entries.length === 0) return null;
  return h('section', { class: 'card' },
    h('h2', {}, title),
    entries.map((entry) =>
      h('article', {},
        h('h3', {}, entry.title),
        h('p', { class: 'muted' }, `${entry.place} · ${entry.period}`),
      ),
    ),
  );
}
