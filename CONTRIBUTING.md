# Contributing Guide

Thank you for contributing to Shopify-QA-Master.

This framework is designed to be a reusable Playwright + TypeScript automation framework for Shopify storefront testing.

---

# Project Structure

```
Shopify-QA-Master
│
├── config/
├── constants/
├── pages/
├── reports/
├── tests/
├── types/
├── utils/
├── README.md
├── ARCHITECTURE.md
└── playwright.config.ts
```

---

# Coding Standards

## TypeScript

- Avoid using `any`.
- Prefer interfaces for reusable data structures.
- Keep methods small and focused.
- Use meaningful variable and method names.

Example:

Good

```ts
collectMetrics()
```

Avoid

```ts
doStuff()
```

---

## Page Objects

Every page should extend `BasePage`.

Example:

```ts
export class ProductPage extends BasePage {
}
```

Business logic belongs inside Page Objects.

Tests should only describe the workflow.

---

## Tests

Each test should:

- Arrange
- Act
- Assert

Example

```ts
Open homepage

↓

Run audit

↓

Verify results
```

Avoid placing business logic inside test files.

---

## Reporting

All reports should use `ReportManager`.

Do not write files directly using `fs.writeFileSync()` unless there is a valid reason.

---

## Folder Conventions

### config/

Environment configuration.

### constants/

Shared constants.

### pages/

Page Object Model classes.

### reports/

Generated test artifacts.

### tests/

Playwright test suites.

### types/

Reusable TypeScript interfaces.

### utils/

Framework utilities.

---

# Naming Conventions

Classes

```
HomePage
ReportManager
AuditRunner
```

Files

```
HomePage.ts
PasswordManager.ts
Accessibility.ts
```

Methods

```
collectMetrics()
takeScreenshot()
verifyLogoVisible()
```

---

# Adding a New Test

1. Create a new folder under `tests/`
2. Create a `.spec.ts` file
3. Reuse existing Page Objects where possible
4. Save reports using `ReportManager`

---

# Adding a New Page

1. Create a new Page Object inside `pages/`
2. Extend `BasePage`
3. Add reusable methods
4. Keep selectors inside the page class

---

# Pull Request Checklist

Before merging:

- Tests pass
- No TypeScript errors
- No unused imports
- Documentation updated
- Reports generated successfully