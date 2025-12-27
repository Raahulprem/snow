# [Conventional Commits Guide](https://github.com/conventional-changelog/commitlint/#what-is-commitlint)

This guide outlines the commit message conventions your team should follow when using Conventional Commits. Each commit message must be in the format:


## Commit Types

- **build**: Changes that affect the build system or external dependencies (example: `npm`, `Gradle`, `Gulp`, etc.)
- **chore**: General tasks and changes that do not modify production code.
- **ci**: Changes related to continuous integration configuration or scripts.
- **docs**: Documentation-only changes.
- **feat**: A new feature or functionality.
- **fix**: A bug fix.
- **perf**: Changes that improve performance.
- **refactor**: Code changes that neither fix a bug nor add a feature.
- **revert**: Reverting a previous commit.
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc.).
- **test**: Adding missing tests or correcting existing tests.

### Examples

| Type     | Description                                | Commit Message Example                          |
| -------- | ------------------------------------------ | ----------------------------------------------- |
| build    | Update to the build process                | `build: update webpack config for prod`         |
| chore    | Update dependencies or minor tasks         | `chore: update dependencies`                    |
| ci       | CI configuration changes                   | `ci: add GitHub Actions for CI pipeline`        |
| docs     | Documentation changes                      | `docs: update README for API usage`             |
| feat     | New feature addition                       | `feat: add login functionality`                 |
| fix      | Bug fix                                    | `fix: resolve issue with user session`          |
| perf     | Performance improvement                    | `perf: optimize image loading time`             |
| refactor | Code restructuring without behavior change | `refactor: change API call structure`           |
| revert   | Revert a previous commit                   | `revert: revert feat(login): add login feature` |
| style    | Code style change                          | `style: fix linting issues in dashboard`        |
| test     | Add or update tests                        | `test: add unit tests for login function`       |

## Format

- **Type**: Specifies the category of the change (e.g., `feat`, `fix`).
- **Scope** (optional): Denotes what part of the codebase was changed (e.g., `login`, `signup`).
- **Description**: A short description of the change.

### Example Commit Message:
