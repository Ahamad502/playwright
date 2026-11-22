import {test,expect,chromium} from "@playwright/test"

test("input validation",async({page})=>{

    await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/address.html?name=&email=ahamad%40jci.com&phone=&dob=&location=&city=")

    const area = await page.locator("#email").inputValue();

    expect(area).toBe("ahamad@gmail.com")


})