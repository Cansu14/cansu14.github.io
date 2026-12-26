import { toProfile } from '../mappers/profileMapper.js';

export class ProfileRepositoryImpl {
  constructor(source) {
    this.source = source;
  }

  async getProfile() {
    return toProfile(await this.source.fetch());
  }
}
