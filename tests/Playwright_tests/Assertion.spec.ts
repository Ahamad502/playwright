import {test,expect,chromium} from "playwright/test"

test("Assertion",async({page})=>{

    await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/address.html")
    //auto retrying assertion
    //await expect(page).toHaveTitle("Playwright InnerText and InnerHTML Practice")

    // Non retrying assertion
    let titlevalue = await page.title()
   
    //expect(titlevalue).toBe("Playwright InnerText and InnerHTML Practice")

    // Negating assertion
    expect(titlevalue).not.toBe("Playwright InnerText")

    //Hard assertion
    //expect(titlevalue).toBe("Playwright InnerText")
    //Here this will stop cuz it is failed
    console.log("Script end here ...............")

    //soft assertions

    expect.soft(titlevalue).toBe("Playwright")

    console.log("This is soft assertion")
})

