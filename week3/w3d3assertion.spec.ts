import {test,expect} from "@playwright/test"

test('Learn Assertions', async ({page}) => {

await page.goto('https://leafground.com/input.xhtml')
let disablebox= page.locator('[placeholder="Disabled"]')
await expect(disablebox).toBeDisabled()
let username=page.locator('[id="j_idt106:float-input"]')
await expect(username).toBeVisible()
await expect(username).toBeEditable()
await username.fill('nandhini',{timeout:4000})
let city= page.locator('[id="j_idt88:j_idt91"]')
await expect.soft(city).toBeDisabled()
await city.fill('madurai')
})
