# Shopify-QA-Master Architecture

Version: **1.0.0**

Author: **Nikunj Patel**

---

# Overview

Shopify-QA-Master is a reusable Playwright + TypeScript automation framework designed specifically for Shopify storefront testing.

The framework follows a modular architecture that separates responsibilities into independent layers, making it easy to maintain, extend, and reuse across multiple Shopify projects.

Core design goals:

- Reusability
- Maintainability
- Scalability
- Readability
- Config-driven execution

---

# High-Level Architecture

```text
                 Configuration
          (env.ts / viewports.ts)
                      │
                      ▼
              Playwright Test Files
                      │
                      ▼
                Page Objects (POM)
                      │
                      ▼
                  BasePage
                      │
      ┌───────────────┼────────────────┐
      ▼               ▼                ▼
 PasswordManager   AuditRunner   Accessibility
      │               │                │
      └───────────────┼────────────────┘
                      ▼
              Reporting Utilities
                      │
                      ▼
                 reports/
```

---

# Folder Structure

```text
Shopify-QA-Master
│
├── config/
│   ├── env.ts
│   └── viewports.ts
│
├── constants/
│   └── ReportPaths.ts
│
├── docs/
│   └── NEW_PROJECT_GUIDE.md
│
├── pages/
│   ├── BasePage.ts
│   └── HomePage.ts
│
├── reports/
│   ├── accessibility/
│   ├── audit/
│   ├── screenshots/
│   ├── lighthouse/
│   └── logs/
│
├── tests/
│   ├── accessibility/
│   ├── audit/
│   ├── homepage/
│   ├── performance/
│   ├── setup/
│   └── visual/
│
├── types/
│   └── Viewport.ts
│
├── utils/
│   ├── accessibility/
│   ├── audit/
│   ├── auth/
│   └── reporting/
│
├── README.md
├── ARCHITECTURE.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── ROADMAP.md
└── playwright.config.ts
```

---

# Framework Layers

## 1. Configuration Layer

The configuration layer contains all project-specific settings.

Location:

```
config/
```

Responsibilities:

- Base URL
- Store password
- Site name
- Responsive viewports

Changing to a new Shopify project should only require updating the configuration files.

---

## 2. Test Layer

Location:

```
tests/
```

Responsibilities:

- Business logic
- Test scenarios
- Assertions
- Test orchestration

Tests should never contain:

- CSS locators
- XPath
- Hardcoded waits
- Repeated logic

---

## 3. Page Object Layer

Location:

```
pages/
```

Responsibilities:

- Element locators
- User interactions
- Page-specific validations

Example pages:

- HomePage
- CollectionPage
- ProductPage
- CartPage

Each page extends `BasePage`.

---

## 4. BasePage Layer

`BasePage` provides reusable functionality shared by all pages.

Current capabilities include:

- Navigation
- Screenshot capture
- Broken link detection
- Horizontal scroll detection
- Metrics collection
- Common waits

This ensures common functionality is implemented once and reused throughout the framework.

---

## 5. Utility Layer

Location:

```
utils/
```

Utilities provide reusable services used by multiple tests.

Current utilities include:

### PasswordManager

Handles Shopify password-protected storefront authentication.

---

### AuditRunner

Runs homepage audits by:

- Verifying homepage load
- Checking logo visibility
- Detecting horizontal scrolling
- Detecting broken links
- Collecting page metrics
- Generating audit reports
- Capturing screenshots

---

### Accessibility

Executes Axe accessibility scans and generates JSON reports.

---

### ReportManager

Centralizes report generation and file paths.

Responsibilities:

- Ensure report folders exist
- Generate report paths
- Save JSON reports

---

### ScreenshotManager

Handles screenshot naming and organization.

---

### CleanupManager

Removes old reports before a new execution.

---

# Report Generation Flow

```text
Test
 │
 ▼
AuditRunner
 │
 ▼
ReportManager
 │
 ▼
reports/
    ├── audit/
    ├── accessibility/
    ├── screenshots/
    └── logs/
```

---

# Authentication Flow

```text
config/env.ts
        │
        ▼
PasswordManager
        │
        ▼
Unlock Shopify Store
        │
        ▼
Run Tests
```

---

# Responsive Testing Flow

```text
viewports.ts
      │
      ▼
Loop Through Devices
      │
      ▼
Execute Same Test
      │
      ▼
Generate Reports
```

---

# Design Principles

## Reusability

Write once, reuse everywhere.

---

## Readability

Tests should describe user behaviour rather than implementation details.

Example:

```text
Go to homepage

Verify homepage loaded

Run audit

Take screenshot

Save report
```

---

## Maintainability

Common functionality should exist in a single location.

---

## Scalability

New pages, utilities, and test suites should be added without modifying existing code.

---

## Separation of Concerns

Each class should have a single responsibility.

Examples:

- BasePage → Shared browser actions
- HomePage → Homepage behaviour
- AuditRunner → Homepage auditing
- ReportManager → Report management

---

# Current Features

- ✅ Playwright + TypeScript
- ✅ Multi-browser execution
- ✅ Responsive testing
- ✅ Page Object Model
- ✅ Homepage auditing
- ✅ Broken link detection
- ✅ Horizontal scroll detection
- ✅ Screenshot generation
- ✅ Accessibility testing
- ✅ Password-protected Shopify support
- ✅ JSON reporting
- ✅ Organized report management

---

# Planned Features

Version 1.1

- Lighthouse integration
- GitHub Actions CI/CD
- HTML dashboard
- Enhanced reporting

Version 1.2

- Shopify Storefront API testing
- CSV / Excel report export
- Performance analytics

Version 2.0

- AI-assisted test generation
- AI bug report summaries
- Framework dashboard

---

# Architecture Summary

The framework is designed to provide a reusable, scalable, and maintainable automation foundation for Shopify storefront testing.

By separating configuration, test logic, page objects, utilities, and reporting, new Shopify projects can be onboarded with minimal setup while keeping the codebase clean and extensible.

---

**Current Version:** Shopify-QA-Master **v1.0.0**