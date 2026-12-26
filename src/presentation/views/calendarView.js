import { WEEKS } from '../../domain/models/contribution.js';
import { strings } from '../../resources/strings.js';
import { h } from './dom.js';

function dayCell(day) {
  const cell = h('span', {
    class: `day day--${day.level}`,
    title: day.date ? strings.dayTitle(day.count, day.date) : null,
  });
  // Setting styles through the CSSOM is allowed by the strict CSP.
  cell.style.gridColumn = day.week + 1;
  cell.style.gridRow = day.weekday + 1;
  cell.style.setProperty('--week', day.week);
  return cell;
}

export function renderCalendar(container, calendar) {
  const hasData = calendar.days.some((day) => day.date);
  container.setAttribute('aria-label',
    hasData ? strings.calendarLabel(calendar.total) : strings.calendarEmptyLabel);
  const grid = h('div', { class: 'calendar' }, calendar.days.map(dayCell));
  grid.style.setProperty('--weeks', WEEKS);
  container.replaceChildren(grid);
}
