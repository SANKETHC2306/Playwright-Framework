# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\e2e\e2e-login.spec.ts >> Login / Logout Flow >> Positive Scenario for login + logout
- Location: tests\e2e\e2e-login.spec.ts:22:9

# Error details

```
TimeoutError: page.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('//li[@id=\'onlineBankingMenu\']')

```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test"
  2  | import { LoginPage } from "../../page-objects/LoginPage"
  3  | import { HomePage } from "../../page-objects/HomePage"
  4  | 
  5  | 
  6  | test.describe.only('Login / Logout Flow', () => {
  7  |     let loginPage: LoginPage
  8  |     let homepage: HomePage
  9  | 
  10 |     // Negative Scenario
  11 |     test('Negative Scenario for login', async ({ page }) => {
  12 |         loginPage = new LoginPage(page)
  13 |         homepage = new HomePage(page)
  14 |         await homepage.visit()
  15 |         await homepage.clickOnSignIn()
  16 |         await loginPage.login("invalid username", "invalid password")
  17 |         await loginPage.wait(3000)
  18 |         await loginPage.assertErrorMessage()
  19 |     })
  20 | 
  21 |     // Positive Scenario + Logout
  22 |     test('Positive Scenario for login + logout', async ({ page }) => {
  23 |         loginPage = new LoginPage(page)
  24 |         homepage = new HomePage(page)
  25 |         await homepage.visit()
  26 |         await homepage.clickOnSignIn()
  27 |         await loginPage.login("username", "password")
  28 |         await page.waitForLoadState()
  29 |        // await page.goto('http://zero.webappsecurity.com/index.html')
> 30 |         await page.click("//li[@id='onlineBankingMenu']")
     |                    ^ TimeoutError: page.click: Timeout 15000ms exceeded.
  31 |         const accountSummaryTab = await page.locator('#account_summary_link')
  32 |         await expect(accountSummaryTab).toBeVisible()
  33 | 
  34 |         await page.goto('http://zero.webappsecurity.com/logout.html')
  35 |         await expect(page).toHaveURL('http://zero.webappsecurity.com/index.html')
  36 |     })
  37 | })
  38 | 
```