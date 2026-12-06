import { test ,expect} from "@playwright/test"



test("Clciking test",async({page})=>{




    //Double Click and Right Click actions in Playwright
    // to summarize:
    // · For double click, use: dblclick()
    // . For right click, use: click({ button: "right" })|

    //await page.goto("file:///C:/Users/ahama/Desktop/Playwright/tests/ecommerce.html#")
    //await page.locator("#allMenu").hover()
    //await page.locator("#clickPracticeLink").click()
    //await page.getByText("🛒 Double Click Me").dblclick()
    //await page.waitForTimeout(5000)


    await page.goto("file:///C:/Users/ahama/Desktop/Playwright/tests/ecommerce.html#")
    await page.locator("#allMenu").hover()
    await page.locator("#clickPracticeLink").click()
    await page.locator("#singleClickButton").click({button:"right"})
    await page.waitForTimeout(5000)

})
