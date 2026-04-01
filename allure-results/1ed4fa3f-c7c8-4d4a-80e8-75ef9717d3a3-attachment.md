# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Registration.spec.ts >> User registers
- Location: tests\Registration.spec.ts:9:7

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://rahulshettyacademy.com/client", waiting until "load"

```

# Test source

```ts
  1  | import { test as base } from '@playwright/test';
  2  | import { TestConfig } from '../../InfineonAutomation/playwrightFixuresFramework/test.config'
  3  | 
  4  | export const test = base.extend({
  5  |   // you can add fixtures here if needed
  6  | });
  7  | 
  8  | test.beforeEach(async ({ page }) => {
  9  |   console.log('Running before each test');
  10 | 
  11 |   console.log(process.env.URL)
  12 |   console.log(process.env.MESSAGE)
  13 | 
  14 |   let config: TestConfig = new TestConfig();
> 15 |   await page.goto(config.appUrl);
     |              ^ Error: page.goto: Target page, context or browser has been closed
  16 | });
  17 | 
  18 | test.afterEach(async ({ page }) => {
  19 |   console.log('Running after each test');
  20 |   await page.close()
  21 | });
  22 | 
  23 | export const expect = test.expect;
```