export class GetContributions {
  /** @param {import('../repositories/contracts.js').ContributionRepository} repository */
  constructor(repository) {
    this.repository = repository;
  }

  execute() {
    return this.repository.getCalendar();
  }
}
