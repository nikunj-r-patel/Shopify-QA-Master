# New Shopify Project Guide

This guide explains how to create a brand-new Shopify automation project using Shopify-QA-Master.

---

# Step 1 - Copy the Framework

Copy the entire Shopify-QA-Master folder.

Rename it.

Example:

Shopify-QA-Master

↓

Shopify-Mexx

or

Shopify-PaulSmith

---

# Step 2 - Install Dependencies

```bash
npm install
```

If Playwright browsers are not installed:

```bash
npx playwright install
```

---

# Step 3 - Update Environment

Open:

config/env.ts

Update:

```ts
export const config = {

    siteName: "Client Name",

    baseUrl: "https://client.myshopify.com",

    passwordProtected: true,

    password: "store-password"

};
```

If the store is public:

```ts
passwordProtected: false
```

---

# Step 4 - Generate Authentication

Run:

```bash
npx playwright test tests/setup
```

This creates:

```
playwright/.auth/shopify.json
```

---

# Step 5 - Configure Viewports

Edit:

```
config/viewports.ts
```

Example:

```ts
{
    name: "desktop",
    width: 1920,
    height: 1080
}
```

Add or remove devices as needed.

---

# Step 6 - Run Homepage Tests

```bash
npm run homepage
```

Verify:

- Homepage loads
- Screenshots generated
- Audit JSON generated

---

# Step 7 - Accessibility

```bash
npm run accessibility
```

Verify:

- Accessibility report created

---

# Step 8 - Visual Testing

Generate baseline:

```bash
npx playwright test tests/visual --update-snapshots
```

Future executions:

```bash
npx playwright test tests/visual
```

---

# Step 9 - Review Reports

Check:

reports/

- accessibility/
- audit/
- screenshots/
- lighthouse/

---

# Step 10 - Create New Pages

Inside:

```
pages/
```

Example:

```
CollectionPage.ts

ProductPage.ts

CartPage.ts
```

Every page should extend:

```ts
BasePage
```

---

# Step 11 - Add Tests

Create tests under:

```
tests/
```

Example:

```
tests/product/

tests/cart/

tests/search/
```

---

# Step 12 - Before Delivery

Run:

```bash
npm run homepage

npm run accessibility
```

Verify:

- No broken links
- No horizontal scrolling
- Screenshots generated
- Accessibility report generated
- Visual tests passing

---

# Project Ready

The framework is now configured for the new Shopify project.