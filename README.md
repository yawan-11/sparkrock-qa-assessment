# Saleor Checkout QA Automation

QA assessment and Playwright automation for the Saleor Paper Storefront.

## Application

https://demo.saleor.io/en/default

## Tech Stack

- Playwright
- TypeScript
- Chromium

## Automated Scenarios

- TC-01: Complete checkout through the Payment step
- TC-02: Prevent checkout when required customer information is missing

## Test Design

The test strategy, coverage, detailed test cases, and observations are available in:

`docs/test-design.md`

## Run Tests

Install dependencies:

```bash
npm install
npx playwright install