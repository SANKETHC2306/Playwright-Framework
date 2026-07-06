import { test, expect } from "@playwright/test"

test.describe("Visual regression testing", ()=>{

    test("Full page snapshots", async({page})=>{
        await page.goto("https://example.com/")
        expect(await page.screenshot()).toMatchSnapshot("homepage.png")
    })

    test("Single element snapshot", async({page})=>{
         await page.goto("https://example.com/")
         const pageElement =  await page.locator("h1")
         expect(await pageElement.screenshot()).toMatchSnapshot("page-title.png")
    })
})