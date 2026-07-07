
# Shopify-QA-Master

![Playwright](https://img.shields.io/badge/Playwright-1.60+-45ba4b?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)
![License](https://img.shields.io/badge/License-MIT-green)
![Version](https://img.shields.io/badge/version-v1.0.0-blue)

A reusable **Playwright + TypeScript** automation framework built specifically for **Shopify storefront testing**.

Designed to be copied, configured and reused across multiple Shopify projects with minimal setup.

---

# Why Shopify-QA-Master?

Instead of creating a new Playwright project for every Shopify client, this framework provides a production-ready foundation with:

- Responsive testing
- Homepage auditing
- Accessibility testing
- Visual regression
- Password-protected Shopify support
- Centralized reporting
- Reusable Page Object Model architecture

---

# Features

| Category | Status |
|-----------|:------:|
| Playwright + TypeScript | ✅ |
| Page Object Model | ✅ |
| Multi Browser | ✅ |
| Responsive Testing | ✅ |
| Homepage Audit | ✅ |
| Broken Link Detection | ✅ |
| Horizontal Scroll Detection | ✅ |
| Accessibility (Axe) | ✅ |
| Visual Regression | ✅ |
| Password Protected Store Support | ✅ |
| JSON Reports | ✅ |
| Screenshot Reports | ✅ |
| Lighthouse | Planned (v1.1) |

---

# Tech Stack

- Playwright
- TypeScript
- Node.js
- Axe-core
- Faker
- XLSX
- Playwright Lighthouse (planned)

---

# Project Structure

```text
Shopify-QA-Master
├── config/
├── constants/
├── docs/
├── pages/
├── reports/
├── tests/
├── types/
├── utils/
├── README.md
├── ARCHITECTURE.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── ROADMAP.md
├── LICENSE
├── package.json
└── playwright.config.ts
```

---

# Installation

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

# Quick Start

1. Update `config/env.ts`
2. Generate authentication

```bash
npx playwright test tests/setup
```

3. Run homepage tests

```bash
npm run homepage
```

4. Review results inside:

```text
reports/
```

---

# Configuration

Update:

```text
config/env.ts
```

Example:

```ts
export const config = {
  siteName: "My Shopify Store",
  baseUrl: "https://example.myshopify.com",
  passwordProtected: false,
  password: ""
};
```

---

# Responsive Viewports

Configure devices in:

```text
config/viewports.ts
```

---

# Available Commands

| Command | Description |
|---------|-------------|
| npm test | Run all tests |
| npm run homepage | Homepage suite |
| npm run accessibility | Accessibility suite |
| npm run audit | Homepage audit |
| npm run headed | Headed mode |
| npm run debug | Debug mode |
| npm run ui | Playwright UI |
| npm run report | Open HTML report |

---

# Reports

```text
reports/
├── accessibility/
├── audit/
├── screenshots/
├── lighthouse/
└── logs/
```

---

# Test Suites

| Folder | Purpose |
|---------|---------|
| tests/homepage | Homepage validation |
| tests/audit | Homepage auditing |
| tests/accessibility | Accessibility |
| tests/visual | Visual regression |
| tests/setup | Authentication |
| tests/performance | Lighthouse |

---

# Framework Architecture

```text
config
   │
   ▼
Playwright Tests
   │
   ▼
Page Objects
   │
   ▼
BasePage
   │
 ├──────────────┬─────────────┐
 ▼              ▼             ▼
Password     AuditRunner  Accessibility
Manager
      \          |          /
       \         |         /
        ▼        ▼        ▼
          ReportManager
               │
               ▼
            reports/
```

---

# Typical Workflow

```text
Clone Framework
      │
      ▼
Update config/env.ts
      │
      ▼
Generate Authentication
      │
      ▼
Run Homepage Tests
      │
      ▼
Run Accessibility Tests
      │
      ▼
Run Visual Tests
      │
      ▼
Review Reports
```

---

# Documentation

| File | Purpose |
|------|---------|
| README.md | Project overview |
| ARCHITECTURE.md | Framework architecture |
| CHANGELOG.md | Release history |
| CONTRIBUTING.md | Contribution guide |
| ROADMAP.md | Future plans |
| docs/NEW_PROJECT_GUIDE.md | Setup guide |

---

# Creating a New Shopify Project

Follow:

```text
docs/NEW_PROJECT_GUIDE.md
```

The guide covers installation, configuration, authentication, running tests and reviewing reports.

---

# Roadmap

Planned improvements:

- Lighthouse integration
- GitHub Actions CI/CD
- HTML dashboard
- Excel / CSV exports
- Shopify API testing
- AI-generated summaries

See `ROADMAP.md` for details.

---

# Contributing

Please read:

```text
CONTRIBUTING.md
```

before contributing.

---

# License

MIT License.

See `LICENSE`.

---

# Author

**Nikunj Patel**

QA Automation Engineer

Built to provide a reusable and scalable Shopify storefront automation framework.

---

# Current Release

**Shopify-QA-Master v1.0.0**
