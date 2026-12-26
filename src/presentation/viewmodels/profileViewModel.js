import { StateFlow } from '../state/stateFlow.js';
import { UiState } from '../state/uiState.js';

export class ProfileViewModel {
  state = new StateFlow(UiState.loading());

  constructor(getProfile) {
    this.getProfile = getProfile;
  }

  async load() {
    try {
      this.state.value = UiState.success(await this.getProfile.execute());
    } catch {
      this.state.value = UiState.error();
    }
  }
}
