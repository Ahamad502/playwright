import {test,expect,chromium} from "@playwright/test"


test("Clciking test",async({page})=>{
    await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/ecomerce.html#")
    await page.getByText("🛒 Double Click Me").dblclick()
    await page.waitForTimeout(5000)

})
