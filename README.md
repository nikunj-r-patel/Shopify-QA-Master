# 🛍️ Shopify-QA-Master

> A reusable Playwright automation framework built specifically for Shopify storefront testing.

---

## 📌 Overview

Shopify-QA-Master is a modular, reusable, and scalable automation framework designed to test Shopify storefronts efficiently.

The framework follows the **Page Object Model (POM)** architecture and includes built-in support for:

- Responsive Testing
- Multi-Browser Testing
- Accessibility Testing
- Broken Link Detection
- Performance Metrics
- Screenshot Capture
- Password-Protected Shopify Stores
- Audit Reports

The goal is to make onboarding a new Shopify project as simple as updating the configuration and reusing the framework.

---

## ✨ Features

### ✅ Core Features

- Playwright Test Framework
- Page Object Model (POM)
- Centralized Configuration
- Responsive Viewport Testing
- Password-Protected Shopify Support
- Automatic Screenshot Capture
- HTML Reporting
- JSON Audit Reports

### ♿ Quality Assurance

- Accessibility Testing (axe-core)
- Broken Link Detection
- Broken Image Detection
- Performance Metrics Collection

### 🌐 Browser Support

- Chromium
- Firefox
- WebKit

### 📱 Responsive Devices

- Mobile
- Tablet
- Laptop
- Desktop

---

## 🚀 Current Version

**Version:** 1.0.0

**Status:** Active Development

---
# 📁 Project Structure

```text
Shopify-QA-Master
│
├── .github/
├── components/
├── config/
├── docs/
├── fixtures/
├── pages/
├── reports/
├── test-data/
├── tests/
├── utils/
├── visual/
├── package.json
├── playwright.config.ts
└── README.md
```

---

## 📂 Folder Overview

### `.github/`

Contains GitHub-specific configuration.

Future use:

- GitHub Actions (CI/CD)
- Issue Templates
- Pull Request Templates

---

### `components/`

Reusable UI components shared across multiple page objects.

Examples:

- Header
- Footer
- Navigation
- Cookie Banner

---

### `config/`

Stores all framework configuration.

Examples:

- Base URL
- Viewports
- Store password
- Site information

Changing Shopify projects should only require updating configuration files.

---

### `docs/`

Framework documentation.

Current documents include:

- Architecture
- Coding Standards

Future documents may include:

- API Testing Guide
- Visual Testing Guide
- Release Notes

---

### `fixtures/`

Reusable test fixtures.

Examples:

- Browser setup
- Authentication
- Shared test context

---

### `pages/`

Implements the **Page Object Model (POM).**

Each page object contains:

- Locators
- Actions
- Assertions

Example:

- BasePage
- HomePage
- ProductPage
- CollectionPage

---

### `reports/`

Stores generated reports.

Examples:

- Audit reports
- Accessibility reports
- Screenshots

---

### `test-data/`

Contains reusable test data.

Examples:

- JSON
- Excel
- CSV

No hardcoded test data should exist inside test files.

---

### `tests/`

Contains automated test suites.

Examples:

- Homepage
- Accessibility
- Audit
- Cart
- Checkout
- Search

Tests should contain only business logic.

---

### `utils/`

Reusable helper classes.

Examples:

- Password handling
- Accessibility
- Reporting
- Logging
- Audit helpers

Utilities should never contain page-specific logic.

---

### `visual/`

Stores visual regression assets.

Structure:

```text
visual/
│
├── baseline/
├── results/
└── diff/
```

Used for future visual regression testing.

---
# 🚀 Quick Start

Follow these steps to create a new Shopify automation project.

---

## Step 1 – Copy the Master Framework

Create a copy of the framework.

Example:

```text
Shopify-QA-Master
            │
            ▼
Shopify-QA-PaulSmith
```

Rename the copied folder to match the Shopify project.

Examples:

- Shopify-QA-PaulSmith
- Shopify-QA-MEXX
- Shopify-QA-ElmoreOil
- Shopify-QA-Nike

Each Shopify project should have its own independent framework.

---

## Step 2 – Install Dependencies

Open the project in Visual Studio Code.

Run:

```bash
npm install
```

If Playwright browsers are not installed:

```bash
npm run install:browsers
```

---

## Step 3 – Configure the Store

Open:

```text
config/env.ts
```

Update:

```ts
export const config = {
  siteName: 'Paul Smith',

  baseUrl: 'https://your-store.myshopify.com',

  passwordProtected: false,

  password: ''
};
```

For development stores:

```ts
passwordProtected: true,

password: 'your-password'
```

No other files should require changes.

---

## Step 4 – Run Tests

Run all tests:

```bash
npm test
```

Run Homepage tests:

```bash
npm run homepage
```

Run Accessibility tests:

```bash
npm run accessibility
```

Run Audit tests:

```bash
npm run audit
```

Open the HTML report:

```bash
npm run report
```

---

## Step 5 – Review Results

Generated artifacts include:

- HTML Report
- JSON Reports
- Screenshots
- Console Logs

Review failures before reporting issues.

---

## Framework Philosophy

The framework is designed so that starting a new Shopify project requires minimal changes.

In most cases, only the configuration file (`config/env.ts`) needs to be updated.

This keeps tests reusable and reduces maintenance across multiple Shopify storefronts.

---

Performance testing (Lighthouse)

Status: Optional

May require matching versions of:
- lighthouse
- playwright-lighthouse

depending on the Node.js ecosystem at the time of installation.

---