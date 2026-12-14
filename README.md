# Shurutech.com website

## Installation

1. **Install Node.js v22 using nvm:**

   ```
   nvm install 22
   nvm use 22
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

## Code Quality

### Running Linting Locally

Before pushing your code, you can run linting and formatting checks locally:

```bash
npm run lint
```

This will automatically fix ESLint issues and format your code with Prettier.

### Pull Request Workflow

**Important:** Before merging any PR, you must:

1. ✅ Wait for the **"Lint & Format Check"** GitHub Action to complete
2. ✅ Review the automated comment posted on your PR with check results
3. ✅ Ensure all checks pass:
   - **Lint Checks** - No errors (warnings are acceptable)
   - **Prettier** - All files properly formatted
   - **Type Check** - No TypeScript errors

The workflow will automatically:

- Run ESLint to catch code issues
- Check code formatting with Prettier
- Validate TypeScript types
- Post a summary comment with results
- Block merge if any check fails

If the workflow fails, fix the issues locally with `npm run lint` and push again.

## Branching Strategy

- All branches should be named according to the type of change being made. Use one of the following prefixes:
  - `feat/` for new features
  - `fix/` for bug fixes
  - `update/` for updates or improvements
  - `refactor/` for code refactoring
  - `chore/` for maintenance tasks
  - `docs/` for documentation changes
  - `test/` for adding or updating tests
  - `ci/` for CI/CD related changes

**Example branch names:**

- `feat/user-authentication`
- `fix/login-bug`
- `update/readme`
- `refactor/header-component`
- `chore/dependency-updates`
- `docs/api-usage`
- `test/unit-tests`
- `ci/github-actions`

> Please ensure your branch name clearly describes the purpose of the branch.
