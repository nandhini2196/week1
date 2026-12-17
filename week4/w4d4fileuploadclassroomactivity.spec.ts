
import { test, expect } from '@playwright/test';

test('Naukri Resume Upload', async ({ page }) => {

    // Step 1: Navigate to Naukri registration
    await page.goto('https://www.naukri.com/registration/createAccount');

    // Step 2: Click on I'm experienced
    await page.locator('(//p[@class="main-2"])[1]').click();

    // Step 3: Upload resume
    await page.locator('#resumeUpload').setInputFiles('Utils/NandhiniResume.pdf');

    await page.waitForTimeout(3000)
});
