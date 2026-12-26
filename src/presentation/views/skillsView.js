import { strings } from '../../resources/strings.js';
import { h } from './dom.js';

export function skillsView(groups) {
  return h('section', { class: 'card' },
    h('h2', {}, strings.skillsTitle),
    h('div', { class: 'skills' },
      groups.map((group) =>
        h('div', { class: `skills__group accent-${group.accent}` },
          h('h3', {}, group.title),
          h('ul', { class: 'tags' }, group.items.map((item) => h('li', {}, item))),
        ),
      ),
    ),
  );
}
