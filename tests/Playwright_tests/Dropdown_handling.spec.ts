import { test ,expect} from "@playwright/test"

test("dropdown handling",async({page})=>{

    //await page.goto("https://www.amazon.in")

    //const dropdown_list = page.getByTitle("Search in")
//
    //We can select the dropdown by the three steps
    //1.index
    //2.value
    //3.label

    //await dropdown_list.selectOption({index:5})

    //await dropdown_list.selectOption({value:"search-alias=freshmeat"})
    //await dropdown_list.selectOption("search-alias=freshmeat")

   // await dropdown_list.selectOption({label:'Amazon Fresh Meat'})

    //await page.waitForTimeout(3000)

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

