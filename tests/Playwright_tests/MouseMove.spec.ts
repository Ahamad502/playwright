import {test,expect,chromium} from "@playwright/test"

test("Mouse move",async({page})=>{

    await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/address.html")

    await page.locator("#allMenu").hover()

    await page.locator("#mobilesLink").click()

    await page.waitForTimeout(5000);


})