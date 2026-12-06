import {test,expect} from "@playwright/test"

test("Alert popup1",async({page})=>{
    await page.goto("http://127.0.0.1:5500/tests/ecommerce.html#")
    await page.locator("#allMenu").hover()
    await page.locator("#dialogPracticeLink").click()

    page.getByText("Show Alert").click();

    const alert = await page.waitForEvent('dialog')

    console.log("Alert message is :",alert.message())

    console.log("The type is :",alert.type())

    alert.accept()


    await page.waitForTimeout(5000)

})