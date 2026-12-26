// Runs only during deployment. The token is never written to the site.
import { mkdir, writeFile } from 'node:fs/promises';

const { GITHUB_TOKEN: token, GITHUB_LOGIN: login = 'Cansu14' } = process.env;
if (!token) throw new Error('GITHUB_TOKEN is not set.');

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection { contributionCalendar {
      totalContributions
      weeks { contributionDays { date contributionCount contributionLevel weekday } }
    } }
  }
}`;

const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}`, 'User-Agent': 'cv-site' },
  body: JSON.stringify({ query, variables: { login } }),
  signal: AbortSignal.timeout(15_000),
});
if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);

const { data, errors } = await response.json();
const calendar = data?.user?.contributionsCollection.contributionCalendar;
if (errors || !calendar) throw new Error(errors?.[0]?.message ?? 'User not found.');

await mkdir('data', { recursive: true });
await writeFile('data/contributions.json', JSON.stringify(calendar));
console.log(`Saved ${calendar.totalContributions} contributions.`);
