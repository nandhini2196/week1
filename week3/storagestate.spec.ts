
import {test, expect} from "@playwright/test"
test("week2day4  assignment", async ({page}) => {
    

await page.goto('http://leaftaps.com/opentaps/control/main')
await page.getByRole('textbox',{name:'Username'}).fill('democsr2')
await page.getByRole('textbox',{name:'Password'}).fill('crmsfa')
 await page.getByRole('button',{name:'Login'}).click()
 await page.waitForTimeout(30000)

await page.context().storageState({path:'playwright/.auth/user.json'})

})

