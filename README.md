# Cansu Akkaya · CV site

Plain HTML, CSS and JavaScript with no dependencies.

## Run locally (Node 22+)
    npm start        # http://localhost:4321
    npm test

To see your real calendar locally (needs GitHub CLI, macOS/Linux):

    GITHUB_TOKEN=$(gh auth token) npm run fetch

## Publish
1. Create a public repo named `cansu14.github.io`.
2. Push this folder to its `main` branch (including the hidden `.github` folder).
3. Settings → Pages → Source: **GitHub Actions**.
4. Actions → run the deploy workflow. Address: https://cansu14.github.io

## Architecture
| Folder | Android equivalent |
|---|---|
| `src/domain` | models, repository interfaces, use cases |
| `src/data` | data sources, mappers, repository implementations |
| `src/presentation` | ViewModels, StateFlow, UiState, views |
| `src/core` | DI (Hilt module), config |
| `src/resources` | strings.xml |
| `src/theme` | Color / Type / Dimens tokens |

Dependencies point inward: presentation → domain ← data.
Edit your content in `src/data/sources/profileLocalSource.js`.
