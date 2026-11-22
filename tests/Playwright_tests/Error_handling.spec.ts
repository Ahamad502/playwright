import {test,expect,chromium} from "playwright/test"

test("Error Validation",async({page})=>{
   await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/address.html?name=&email=ahamad%40jci.com&phone=&dob=&location=&city=")

await page.getByText("Submit").first().click();

const errorMsg=await page.locator("#nameError").textContent(); // text of element

console.log(errorMsg)

expect(errorMsg).toBe("Full Name is required") // Validating Error Message

await page.waitForTimeout(5000)

})