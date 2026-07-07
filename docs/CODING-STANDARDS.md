# Shopify-QA-Master Coding Standards

Version: 1.0.0

---

# Purpose

These standards ensure that every file in the framework follows the same structure and naming conventions.

Consistency makes the framework easier to maintain, review, and extend.

---

# Folder Naming

Use lowercase.

Examples

config

pages

tests

utils

fixtures

reports

---

# File Naming

Use PascalCase for classes.

Examples

BasePage.ts

HomePage.ts

ProductPage.ts

AuditRunner.ts

PageLoader.ts

ReportManager.ts

Use camelCase for configuration files.

Examples

env.ts

viewports.ts

accessibility.ts

password.ts

---

# Class Naming

Always use PascalCase.

Good

HomePage

BasePage

AuditRunner

Bad

homepage

basepage

audit_manager

---

# Method Naming

Always use camelCase.

Good

goto()

takeScreenshot()

checkBrokenLinks()

collectMetrics()

verifyHeroBanner()

Bad

GoTo()

Take_Screenshot()

verify_hero()

---

# Variable Naming

Use descriptive names.

Good

heroBanner

productTitle

collectionCards

navigationMenu

Avoid

a

b

temp

test1

---

# Constants

Use UPPER_SNAKE_CASE.

Example

DEFAULT_TIMEOUT

MAX_RETRY_COUNT

SCREENSHOT_FOLDER

---

# Comments

Only add comments that explain "why."

Avoid comments that explain obvious code.

Good

// Wait for Shopify lazy-loaded sections to render.

Avoid

// Click button

---

# Test Naming

Use descriptive test names.

Good

Homepage loads successfully on desktop

Hero banner is visible

Navigation menu opens correctly

Avoid

Homepage test

Test 1

Desktop

---

# Assertions

Every assertion should verify one behavior.

Avoid grouping many unrelated assertions together.

---

# Page Objects

Page Objects should contain:

Locators

Actions

Assertions

Nothing else.

No file writing.

No report generation.

No console logging.

---

# Utilities

Utilities contain reusable functionality.

Examples

Password handling

Accessibility

Reporting

Logging

Audit

Utilities should never contain business-specific logic.

---

# Wait Strategy

Preferred order

1. Locator waits

2. Load state waits

3. Network idle

Avoid

waitForTimeout()

unless there is no better alternative.

---

# Screenshot Naming

Use this format.

browser-testName-viewport.png

Example

chromium-homepage-desktop.png

---

# Report Naming

Use lowercase.

Examples

audit-desktop.json

performance-mobile.json

accessibility-tablet.json

---

# Documentation

Every major feature must include documentation inside the docs folder.

---

# Goal

Write code that another QA engineer can understand without explanation.

Readable code is better than clever code.