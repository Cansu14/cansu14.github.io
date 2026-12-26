/**
 * @typedef {{ date: string, count: number, level: 0|1|2|3|4, week: number, weekday: number }} Day
 * @typedef {{ total: number, days: Day[] }} Calendar
 */
/** About six months. */
export const WEEKS = 26;
export const DAYS_PER_WEEK = 7;

/** A blank calendar, shown until real data is available. */
export function emptyCalendar() {
  const days = Array.from({ length: WEEKS * DAYS_PER_WEEK }, (_, index) => ({
    date: '',
    count: 0,
    level: 0,
    week: Math.floor(index / DAYS_PER_WEEK),
    weekday: index % DAYS_PER_WEEK,
  }));
  return { total: 0, days };
}
