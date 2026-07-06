import { test, expect } from '@playwright/test'
import {loadHomepage, assertTitle } from '../helpers'


test("Simple basic test", async ({ page }) => {
    await page.goto("https://example.com/")
    const pageTitle = await page.locator('h1')
    await expect(pageTitle).toContainText('Example Domain')
})

test("Clicking elements", async ({ page }) => {
    await page.goto("http://zero.webappsecurity.com/")
    await page.click("//button[@id='signin_button']")
    await page.click("//input[@type='submit']")

    const errorMessage = await page.locator("//div[@class='alert alert-error']")
    await expect(errorMessage).toContainText("Login and/or password are wrong.")

})


test.skip("Selectors", async({page})=>{
    //Text
    await page.click("text=some text")

    //Css selector
    await page.click("button")

    //ID
    await page.click('$id')

    //class
    await page.click('.class')

    //only visible Css Selector
    await page.click(".submit-button:visible")

    //Combination
    await page.click('#username ,first')

    //Xpath
    await page.click("//button")
})

test.describe("My first test suite", ()=>{
    test("Working with inputs", async ({ page }) => {

    await page.goto("http://zero.webappsecurity.com/")
    await page.click("//button[@id='signin_button']")
    await page.type("//input[@id='user_login']", "some username")
    await page.type("//input[@id='user_password']", "some password")

    await page.click("//input[@type='submit']")

    
    const errorMessage = await page.locator("//div[@class='alert alert-error']")
    await expect(errorMessage).toContainText("Login and/or password are wrong.")
})

test("Assertions @myTag", async({page})=>{
     await page.goto("https://example.com/")
     await expect(page).toHaveURL("https://example.com/")
     await expect(page).toHaveTitle("Example Domain")

     const pageTitle = await page.locator('h1')
    await expect(pageTitle).toBeVisible()
    await expect(pageTitle).toHaveText("Example Domain")
    await expect(pageTitle).toHaveCount(1)

    const nonExistingElement = await page.locator("h5")
    await expect(nonExistingElement).not.toBeVisible()

})

})



test("Screenshots", async({page})=>{
    //1. Load website
     await page.goto("https://example.com/")
    //2. take screenshot of full page
    await page.screenshot({path: "screenshot.png", fullPage: true})

})

test("Single element screenshot", async({page})=>{
     await page.goto("https://example.com/")
     const element = await page.locator("h1")
     await element.screenshot({path: "single_element_ss.png"})
})

test.describe.parallel("Hooks", ()=>{
    test.beforeEach(async ({page})=>{             //Load the website bfr each of the test case start running, so we use before each
         await page.goto("https://example.com/")
    })
test("Screenshots", async({page})=>{
    //1. Load website
    // await page.goto("https://example.com/")
    //2. take screenshot of full page
    await page.screenshot({path: "screenshot.png", fullPage: true})

})

test("Single element screenshot", async({page})=>{
    // await page.goto("https://example.com/")
     const element = await page.locator("h1")
     await element.screenshot({path: "single_element_ss.png"})
})
})

test("Custom Helpers", async ({page})=>{
    await loadHomepage(page)
   // await page.pause()
    await assertTitle(page)
})



