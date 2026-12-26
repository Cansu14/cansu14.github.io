import { strings } from '../../resources/strings.js';
import { externalLink, h } from './dom.js';

export function headerView(profile) {
  return h('header', { class: 'card hero' },
    h('div', { class: 'avatar', 'aria-hidden': 'true' }, h('span', {}, profile.initials)),
    h('div', { class: 'hero__body' },
      h('h1', {}, profile.name),
      h('p', { class: 'role' }, profile.role),
      h('nav', { class: 'actions' },
        h('a', { class: 'button button--primary', href: `mailto:${profile.email}` }, profile.email),
        externalLink(profile.linkedinUrl, strings.linkedinLink),
        externalLink(profile.githubUrl, strings.githubLink),
        h('button', { type: 'button', class: 'button print', onclick: () => window.print() }, strings.savePdf),
      ),
    ),
  );
}
