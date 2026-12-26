const LEVELS = Object.freeze({
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
});

/** Converts GitHub's response shape (DTO) into the domain model. */
export function toCalendar(dto) {
  const days = dto.weeks.flatMap((week, weekIndex) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVELS[day.contributionLevel] ?? 0,
      week: weekIndex,
      weekday: day.weekday,
    })),
  );
  return { total: dto.totalContributions, days };
}
