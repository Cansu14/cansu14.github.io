export class GetProfile {
  /** @param {import('../repositories/contracts.js').ProfileRepository} repository */
  constructor(repository) {
    this.repository = repository;
  }

  execute() {
    return this.repository.getProfile();
  }
}
