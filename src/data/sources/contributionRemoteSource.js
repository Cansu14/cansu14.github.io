/** Reads the JSON file generated at deploy time. */
export function createContributionSource({ contributionsUrl, requestTimeoutMs }) {
  return {
    async fetch() {
      const response = await fetch(contributionsUrl, {
        signal: AbortSignal.timeout(requestTimeoutMs),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      return response.json();
    },
  };
}
