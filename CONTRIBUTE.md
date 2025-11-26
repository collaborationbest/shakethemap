# Git Workflow Guide for Developers

This document outlines the workflow and conventions for managing tasks, branches, commits, and pull requests in our project.

## Branch Naming Convention

We follow a structured branch naming convention based on the type of work being done.

**Format**: `<type>/<ticket-id>-<short-description>`

**Types**:
- `feat/` - New features
- `fix/` - Bug fixes
- `hotfix/` - Urgent fixes for production
- `refactor/` - Code refactoring
- `docs/` - Documentation changes
- `test/` - Adding or updating tests
- `chore/` - Maintenance tasks

**Example**: `feat/T-23-new-dashboard`

**Reference**: [Git Branch Naming Conventions](https://medium.com/@abhay.pixolo/naming-conventions-for-git-branches-a-cheatsheet-8549feca2534)

## Commit Message Convention

We use conventional commits to maintain a clean and readable commit history.

**Format**: `<type>(<optional scope>): <description>`

**Types**:
- `feat` - A new feature
- `fix` - A bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, missing semicolons, etc.)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Maintenance tasks

**Examples**:
- `feat(auth): add login functionality`
- `fix(dashboard): resolve data loading issue`
- `docs(readme): update installation instructions`

**Reference**: [Conventional Commits Specification](https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13)

## Workflow: From Ticket to Pull Request

### 1. Create a Branch from Development

Before starting any work, ensure your local `development` branch is up to date:

```bash
git checkout development
git pull origin development
```

Create your feature branch:

```bash
git checkout -b feat/T-23-new-dashboard
```

### 2. Make Clear Commits

As you work on your task, create clear and atomic commits following the commit message convention:

```bash
git add .
git commit -m "feat(dashboard): add user statistics widget"
```

### 3. Squash Commits if Necessary

Once your task is complete, review your commit history. If you have multiple small commits that should be combined, squash them into meaningful commits:

```bash
git rebase -i HEAD~n  # where n is the number of commits to review
```

### 4. Test Your Work

**During development**:
```bash
docker compose -f .\docker-compose\development.yml up --build
```

**Final test before PR** (simulates staging environment):
```bash
docker compose -f .\docker-compose\local-build.yml up --build
```

Make sure all tests pass and the application works as expected.

### 5. Create a Pull Request

Push your branch to the remote repository:

```bash
git push origin feat/T-23-new-dashboard
```

Create a pull request on GitHub targeting the `development` branch.

**If conflicts exist**:
1. Pull the latest changes from `development`
2. Resolve conflicts locally
3. Test again
4. Push the resolved changes

```bash
git checkout development
git pull origin development
git checkout feat/T-23-new-dashboard
git merge development
# Resolve conflicts
git add .
git commit -m "chore: resolve merge conflicts with development"
git push origin feat/T-23-new-dashboard
```

## Important Rules

### ⛔ Never Push Directly

- **NEVER** push directly to `main`
- **NEVER** push directly to `development`

All changes must go through pull requests and code review.

### Protected Branches

- `main` - Production branch
- `development` - Integration branch

These branches are protected and require pull requests for any changes.

---

## Quick Reference

| Action | Command |
|--------|---------|
| Update development | `git checkout development && git pull origin development` |
| Create branch | `git checkout -b <type>/<ticket-id>-<description>` |
| Commit changes | `git commit -m "<type>(<scope>): <description>"` |
| Test (dev) | `docker compose -f .\docker-compose\development.yml up --build` |
| Test (staging) | `docker compose -f .\docker-compose\local-build.yml up --build` |
| Push branch | `git push origin <branch-name>` |

---

**Questions?** If you're unsure about any step in this workflow, please ask before proceeding.