import { strings } from '../../resources/strings.js';
import { renderCalendar } from './calendarView.js';
import { h } from './dom.js';
import { headerView } from './headerView.js';
import { projectsView } from './projectsView.js';
import { skillsView } from './skillsView.js';
import { timelineView } from './timelineView.js';

/** Connects views to view models. Views never talk to the data layer. */
export function renderApp(root, { profileViewModel, contributionViewModel }) {
  const calendar = h('section', { class: 'card calendar-card', role: 'img' });

  profileViewModel.state.collect((state) => {
    if (state.status === 'error') root.replaceChildren(h('p', {}, strings.loadError));
    if (state.status !== 'success') return;

    const profile = state.data;
    root.replaceChildren(...[
      headerView(profile),
      skillsView(profile.skillGroups),
      timelineView(strings.experienceTitle, profile.experience),
      projectsView(profile.projects),
      calendar,
      timelineView(strings.educationTitle, profile.education),
    ].filter(Boolean));
  });

  contributionViewModel.state.collect((state) => renderCalendar(calendar, state.data));

  profileViewModel.load();
  contributionViewModel.load();
}
