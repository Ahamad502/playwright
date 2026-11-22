import {test,expect,chromium} from "playwright/test"

test("Text Content Methods",async({page})=>{

    await page.goto("file:///c%3A/Users/jahamaab/OneDrive%20-%20Johnson%20Controls/Desktop/PlaywrightAutomation/address.html")

    const textbro = await page.locator("#para6").textContent();

    const textbro1 = await page.locator("#para6").innerHTML();

    const textbro2 = await page.locator("#para6").innerText();

    console.log("the para is", textbro)

    console.log("the para is", textbro1)

    console.log("the para is", textbro2)

    await page.waitForTimeout(3000)



})
