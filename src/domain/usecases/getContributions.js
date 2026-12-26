import { WEEKS } from '../models/contribution.js';

export class GetContributions {
  /** @param {import('../repositories/contracts.js').ContributionRepository} repository */
  constructor(repository) {
    this.repository = repository;
  }

  /** Returns only the most recent weeks. */
  async execute() {
    const { days } = await this.repository.getCalendar();
    const lastWeek = Math.max(...days.map((day) => day.week));
    const firstWeek = Math.max(0, lastWeek - WEEKS + 1);
    const recent = days
      .filter((day) => day.week >= firstWeek)
      .map((day) => ({ ...day, week: day.week - firstWeek }));
    const total = recent.reduce((sum, day) => sum + day.count, 0);
    return { total, days: recent };
  }
}
