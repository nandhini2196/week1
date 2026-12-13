import {test, expect} from "@playwright/test"

test.use({

    storageState:"playwright/.auth/user.json"
})


test("learn PW locators",async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/login')

//getByTitle()
 await page.locator(".crmsfa").click();
})