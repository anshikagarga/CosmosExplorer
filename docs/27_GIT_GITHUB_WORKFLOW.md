# COSMOS EXPLORER
## Git and GitHub Workflow

**Project Name:** Cosmos Explorer  
**Document Type:** Git and GitHub Workflow  
**Phase:** 1.8 — Technical Design and Project Setup  
**Task:** 1.8.4  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define a professional but practical Git and GitHub workflow for the two Cosmos Explorer repositories.

The workflow should:

- Keep the main branch stable.
- Separate work in progress.
- Make changes reviewable.
- Preserve meaningful milestones.
- Support a single developer.
- Avoid unnecessary branch complexity.

## 2. Repository Strategy

The project uses two repositories:

1. `cosmos-explorer-web`
2. `cosmos-explorer-api`

Each repository has its own:

- Branches.
- Issues or task list.
- Pull requests.
- CI checks.
- README.
- Documentation.
- Release history.

Shared product decisions are documented in the project planning materials and referenced from both repositories.

## 3. Branching Strategy

### Permanent branches

#### `main`

- Stable, reviewed code.
- Suitable for a demo or release.
- Should pass required checks.
- Never receive unreviewed experimental work.

#### `develop`

- Integration branch for completed feature work.
- Used to combine changes before a stable release.
- Should remain usable but may contain in-progress integration fixes.

### Temporary branches

Feature branches:

```text
feature/<short-description>
```

Examples:

```text
feature/saturn-scene
feature/guided-facts
feature/source-detail
feature/authentication
feature/profile-form
```

Fix branches:

```text
fix/<short-description>
```

Documentation branches:

```text
docs/<short-description>
```

Test branches:

```text
test/<short-description>
```

## 4. Branch Flow

```mermaid
flowchart LR
    MAIN[main] --> DEVELOP[develop]
    DEVELOP --> FEATURE[feature/...]
    FEATURE --> REVIEW[Self-review and tests]
    REVIEW --> DEVELOP
    DEVELOP --> RELEASE[Release review]
    RELEASE --> MAIN
```

### Rules

1. Create a branch from `develop`.
2. Keep one feature or task per branch.
3. Commit small, understandable changes.
4. Run local tests.
5. Open a pull request to `develop`.
6. Self-review the diff.
7. Merge after checks pass.
8. Merge `develop` into `main` only for a reviewed milestone.

## 5. Commit Convention

Use short, descriptive commits.

Examples:

```text
Add Saturn scene controls
Create guided facts API
Fix source return state
Document local setup
Add authentication validation tests
```

### Commit rules

- Use the imperative mood.
- Keep the subject under 72 characters.
- Describe one clear change.
- Avoid vague messages such as "updates" or "fix stuff".
- Include a body when context is needed.
- Do not commit secrets or generated dependency folders.

## 6. Pull Request Workflow

Each pull request should include:

1. A short summary.
2. The problem or task addressed.
3. What changed.
4. How it was tested.
5. Screenshots or recordings when UI behavior changed.
6. Known limitations.
7. A checklist for acceptance criteria.

### Pull request flow

1. Open a pull request from the feature branch to `develop`.
2. Review the diff for scope and correctness.
3. Run required checks.
4. Resolve failures and review comments.
5. Merge after self-review.
6. Delete the feature branch after merging.

### Self-review questions

- Does this solve the approved task?
- Does it introduce unapproved scope?
- Are tests included for behavior changes?
- Are secrets and private data excluded?
- Does the UI remain accessible?
- Are error states handled?
- Does the change preserve existing behavior?

## 7. Required Checks

### Frontend repository

- Lint.
- Unit and component tests.
- Production build.
- Critical E2E tests for merged feature changes.
- Accessibility checks for UI changes.

### Backend repository

- Lint.
- Unit tests.
- Integration tests.
- API contract checks.
- Security-focused tests for authentication changes.

Checks should be automated where practical.

## 8. README Structure

Each repository README should contain:

1. Project name and purpose.
2. Current MVP scope.
3. Technology stack.
4. Prerequisites.
5. Local setup.
6. Environment variables.
7. Run commands.
8. Test commands.
9. Build commands.
10. Project structure summary.
11. API or frontend integration notes.
12. Known limitations.
13. Contribution workflow.
14. License, if chosen.

The README should not duplicate the full product foundation documents.

## 9. Documentation Organization

### Frontend repository

```text
docs/
├── LOCAL_SETUP.md
├── API_CONTRACT.md
├── DESIGN_HANDOFF.md
└── TESTING.md
```

### Backend repository

```text
docs/
├── API_DESIGN.md
├── DATABASE_DESIGN.md
├── SECURITY.md
├── LOCAL_SETUP.md
└── TESTING.md
```

### Project planning location

The Stage 1 and Stage 2 planning documents remain in the project planning workspace and should be linked from repository READMEs.

## 10. GitHub Issues

Use issues for:

- Approved features.
- Bugs.
- Documentation tasks.
- Test gaps.
- Security concerns.

Each issue should include:

- User or technical problem.
- Acceptance criteria.
- Relevant design or architecture reference.
- Priority.
- Dependencies.

Do not create an issue for every small implementation detail.

## 11. Release Workflow

For a release milestone:

1. Confirm `develop` passes all required checks.
2. Review the release scope.
3. Update documentation and versions.
4. Merge `develop` into `main`.
5. Add a release tag.
6. Run production smoke tests.
7. Record known limitations.

Release tags may follow:

```text
v0.1.0
v0.2.0
```

## 12. Protected Branch Rules

Where available:

- Protect `main`.
- Require pull requests.
- Require CI checks.
- Prevent force-push.
- Prevent direct deletion.
- Allow self-review where a team is not available.

`develop` may have lighter protections but should still require checks.

## 13. Files to Ignore

Both repositories should ignore:

- `node_modules`
- Build output
- Environment files
- Local logs
- Coverage output
- Editor-specific state
- OS-generated files
- Secrets and credentials
- Local database data

## 14. Workflow Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Direct commits to `main` | unstable release | Protect `main` |
| Long-lived feature branches | merge conflicts | Keep branches small and short-lived |
| Vague commits | difficult review | Use clear descriptive subjects |
| Secrets committed accidentally | security breach | Ignore files and review diffs |
| Documentation drifts | setup becomes unreliable | Update docs with feature changes |
| Too many branches | confusion | Use only main, develop, and feature/fix/docs branches |

---

## Review Checklist

- [x] Separate repositories use main, develop, and feature branches.
- [x] Commit messages are short and descriptive.
- [x] Pull requests include summary, tests, and self-review.
- [x] Required checks are defined.
- [x] README and documentation structure are clear.
- [x] Release and branch protection rules are practical.
- [x] Secrets and generated files are excluded.

**Status:** Approved.
