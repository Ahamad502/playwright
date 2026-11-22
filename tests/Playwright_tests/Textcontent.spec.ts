import {test,expect,chromium} from "playwright/test"

test("Text Content",async({page})=>{

    await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/address.html")

    const textbro = await page.locator("#para").textContent();

    console.log("the para is", textbro)

    await page.waitForTimeout(3000)



})