import { test, expect } from "@playwright/test"
import { LoginPage } from "../../page-objects/LoginPage"
import { HomePage } from "../../page-objects/HomePage"


test.describe.only('Login / Logout Flow', () => {
    let loginPage: LoginPage
    let homepage: HomePage

    //Checking new branch..
    // Negative Scenario
    test('Negative Scenario for login', async ({ page }) => {
        loginPage = new LoginPage(page)
        homepage = new HomePage(page)
        await homepage.visit()
        await homepage.clickOnSignIn()
        await loginPage.login("invalid username", "invalid password")
        await loginPage.wait(3000)
        await loginPage.assertErrorMessage()
    })

    // Positive Scenario + Logout
    test('Positive Scenario for login + logout', async ({ page }) => {
        loginPage = new LoginPage(page)
        homepage = new HomePage(page)
        await homepage.visit()
        await homepage.clickOnSignIn()
        await loginPage.login("username", "password")
        await page.waitForLoadState()
       // await page.goto('http://zero.webappsecurity.com/index.html')
        await page.click("//li[@id='onlineBankingMenu']")
        const accountSummaryTab = await page.locator('#account_summary_link')
        await expect(accountSummaryTab).toBeVisible()

        await page.goto('http://zero.webappsecurity.com/logout.html')
        await expect(page).toHaveURL('http://zero.webappsecurity.com/index.html')
    })
})
