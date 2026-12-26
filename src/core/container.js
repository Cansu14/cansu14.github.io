// Manual dependency injection, the web equivalent of a Hilt module.
import { config } from './config.js';
import { createProfileSource } from '../data/sources/profileLocalSource.js';
import { createContributionSource } from '../data/sources/contributionRemoteSource.js';
import { ProfileRepositoryImpl } from '../data/repositories/profileRepositoryImpl.js';
import { ContributionRepositoryImpl } from '../data/repositories/contributionRepositoryImpl.js';
import { GetProfile } from '../domain/usecases/getProfile.js';
import { GetContributions } from '../domain/usecases/getContributions.js';
import { ProfileViewModel } from '../presentation/viewmodels/profileViewModel.js';
import { ContributionViewModel } from '../presentation/viewmodels/contributionViewModel.js';

/** Pass `overrides` to swap a data source, for example in tests. */
export function createAppContainer(overrides = {}) {
  const profileSource = overrides.profileSource ?? createProfileSource();
  const contributionSource = overrides.contributionSource ?? createContributionSource(config);

  return {
    profileViewModel: new ProfileViewModel(new GetProfile(new ProfileRepositoryImpl(profileSource))),
    contributionViewModel: new ContributionViewModel(
      new GetContributions(new ContributionRepositoryImpl(contributionSource)),
    ),
  };
}
