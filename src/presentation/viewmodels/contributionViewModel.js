import { emptyCalendar } from '../../domain/models/contribution.js';
import { StateFlow } from '../state/stateFlow.js';
import { UiState } from '../state/uiState.js';

export class ContributionViewModel {
  state = new StateFlow(UiState.success(emptyCalendar()));

  constructor(getContributions) {
    this.getContributions = getContributions;
  }

  async load() {
    try {
      this.state.value = UiState.success(await this.getContributions.execute());
    } catch {
      // Keep the blank calendar so the page never looks broken.
    }
  }
}
