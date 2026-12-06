import {test,expect} from "@playwright/test"

test("Alert popup",async({page})=>{
    await page.goto("http://127.0.0.1:5500/tests/ecommerce.html#")

    page.on('dialog',async popup=>{
        console.log("JavaScript message",popup.message())
        console.log("Alert type",popup.type())
        await page.waitForTimeout(5000)
        popup.accept();
    })
    await page.locator("#allMenu").hover()
    await page.locator("#dialogPracticeLink").click()
    await page.getByText("Show Alert").click()
    await page.waitForTimeout(5000)

})