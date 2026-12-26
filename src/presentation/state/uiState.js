export const UiState = Object.freeze({
  loading: () => ({ status: 'loading' }),
  success: (data) => ({ status: 'success', data }),
  error: () => ({ status: 'error' }),
});
