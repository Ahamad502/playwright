import {test,chromium,expect} from "@playwright/test"

test("clear the value",async({page})=>{
   
    await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/address.html?name=&email=ahamad%40jci.com&phone=&dob=&location=&city=")

    //await page.locator("#email").clear();

    //await page.locator("#email").fill("ahamad@jci.comllll")

    const email_Value = page.getByPlaceholder("Enter your email")

    //await email_Value.clear()

    await email_Value.fill("")
    await email_Value.fill("ahamad@jci.com")

    await page.waitForTimeout(2000);

})