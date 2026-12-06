import {test,expect} from "@playwright/test"


test("Scroll down",async({page})=>{
    await page.goto("file:///C:/Users/ahama/Desktop/Playwright/tests/ecommerce.html#")
    const dropdown = page.locator(".dropdown")
    await dropdown.hover()
    await expect(page.locator("#formsLink")).toBeVisible()
    await page.locator("#formsLink").click()
    const scrollInformation = page.getByRole("button", { name: "Submit" })
    await scrollInformation.scrollIntoViewIfNeeded()
    await page.waitForTimeout(4000)


})