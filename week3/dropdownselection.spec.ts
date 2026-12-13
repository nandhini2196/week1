import { chromium, expect, test } from "@playwright/test"
test('Telerik Dropdown test', async ({ page }) => {
    await page.goto('https://www.telerik.com/contact')
    //Select dropdown values
    await page.getByRole('combobox', { name: "what can we help you with?" }).first().selectOption({label:"General Inquiries"})
    await page.getByRole('combobox', { name: "Product Interest" }).selectOption({value:"DevCraft"})
     await  page.getByRole('combobox', { name: "Country/Territory" }).selectOption({index:2})    
    await page.waitForTimeout(30000)

 //Screenshot after execution
    page.screenshot({
        path:'screenshots/telerik-contact.png',
        fullPage:true
    }) 

    })
