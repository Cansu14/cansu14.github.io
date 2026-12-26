import { toCalendar } from '../mappers/contributionMapper.js';

export class ContributionRepositoryImpl {
  constructor(source) {
    this.source = source;
  }

  async getCalendar() {
    return toCalendar(await this.source.fetch());
  }
}
