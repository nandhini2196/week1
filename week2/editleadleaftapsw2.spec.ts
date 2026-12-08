
import {test, expect} from "@playwright/test"
test("week2day4  assignment", async ({page}) => {
    

await page.goto('http://leaftaps.com/opentaps/control/main')
await page.getByRole('textbox',{name:'Username'}).fill('democsr2')
await page.getByRole('textbox',{name:'Password'}).fill('crmsfa')
 await page.getByRole('button',{name:'Login'}).click()
 await page.locator(".crmsfa").click();
await page.getByRole('link',{name:'Leads'}).click()
await page.getByRole('link',{name:'Create Lead'}).click()
await page.locator("#createLeadForm_companyName").fill('nandhini.com')
await page.locator("#createLeadForm_firstName").nth(0).fill('balu')
await page.locator("#createLeadForm_lastName").nth(0).fill('mani')
await page.locator(".smallSubmit").click()
await page.getByRole('link',{name:'Edit'}).click()
await page.locator("#updateLeadForm_companyName").fill('jegan.com')
await page.locator(".smallSubmit").first().click()

})
