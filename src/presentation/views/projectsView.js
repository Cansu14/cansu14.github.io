import { strings } from '../../resources/strings.js';
import { externalLink, h } from './dom.js';
import { icon } from './icons.js';

function projectCard(project) {
  return h('article', { class: `card project accent-${project.accent}` },
    h('div', { class: 'project__icon' }, icon(project.icon)),
    h('h3', {}, project.name),
    h('p', { class: 'muted' }, project.description),
    h('ul', { class: 'highlights' }, project.highlights.map((text) => h('li', {}, text))),
    h('ul', { class: 'tags' }, project.tags.map((tag) => h('li', {}, tag))),
    h('div', { class: 'project__footer' },
      project.url
        ? externalLink(project.url, strings.viewCode)
        : h('span', { class: 'muted' }, strings.privateRepository),
    ),
  );
}

export function projectsView(projects) {
  return h('section', {},
    h('h2', {}, strings.projectsTitle),
    h('div', { class: 'projects' }, projects.map(projectCard)),
  );
}
