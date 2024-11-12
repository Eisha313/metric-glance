# Contributing to Metric Glance

Thank you for your interest in contributing to Metric Glance! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Code Style](#code-style)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

---

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Git

### Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/metric-glance.git
   cd metric-glance
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## Development Workflow

1. Create a new branch for your feature or fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes, following the code style guidelines

3. Test your changes locally

4. Commit your changes using conventional commits

5. Push to your fork and create a pull request

---

## Code Style

### TypeScript

- Use TypeScript for all new files
- Define explicit types for props and function parameters
- Avoid `any` type; use `unknown` if type is truly unknown

### React Components

- Use functional components with hooks
- Place components in appropriate directories:
  - `components/ui/` - Reusable UI primitives
  - `components/dashboard/` - Dashboard-specific components
  - `components/layout/` - Layout components

### Styling

- Use Tailwind CSS for styling
- Use the `cn()` utility for conditional classes
- Follow mobile-first responsive design

### File Naming

- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Hooks: `useHookName.ts`
- Tests: `ComponentName.test.tsx`

---

## Commit Guidelines

We use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

### Format

```
type(scope): description

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(charts): add zoom controls to line chart

fix(table): correct sorting for numeric columns

docs: update component usage guide
```

---

## Pull Request Process

1. **Title**: Use a clear, descriptive title following conventional commit format

2. **Description**: Include:
   - What changes were made
   - Why the changes were necessary
   - Any breaking changes
   - Screenshots for UI changes

3. **Checklist**:
   - [ ] Code follows project style guidelines
   - [ ] Changes have been tested locally
   - [ ] Documentation has been updated if needed
   - [ ] No console errors or warnings
   - [ ] Accessibility has been considered

4. **Review**: Address any feedback from reviewers

5. **Merge**: Once approved, your PR will be merged

---

## Questions?

Feel free to open an issue for any questions or discussions about contributing.
