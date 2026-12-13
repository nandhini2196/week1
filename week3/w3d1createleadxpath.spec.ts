
import { test, expect } from "@playwright/test";

test("Create Lead in Leaftaps", async ({ page }) => {

    // 1. Navigate to URL
    await page.goto("http://leaftaps.com/opentaps/control/main");
    // 2. Enter Username
    await page.locator("//input[@id='username']").fill("Demosalesmanager");
    // 3. Enter Password
    await page.locator("//input[@id='password']").fill("crmsfa");
    // 4. Click Login button
    await page.locator("//input[@value='Login']").click();
    // 5. Click CRM/SFA
    await page.locator("//a[contains(text(),'CRM/SFA')]").click();
   // 6. Click Leads
    await page.locator("//a[text()='Leads']").click();
  // 7. Click Create Lead
    await page.locator("//a[text()='Create Lead']").click();
   // 8. Fill Company Name
    await page.locator("//input[@id='createLeadForm_companyName']").fill("ABC Technologies");
   // 9. Fill First Name
    await page.locator("//input[@id='createLeadForm_firstName']").fill("Nandhini");
   // 10. Fill Last Name
    await page.locator("//input[@id='createLeadForm_lastName']").fill("Balu");
  // 11. Fill Salutation
    await page.locator("//input[@id='createLeadForm_personalTitle']").fill("Ms");
  // 12. Fill Title
    await page.locator("//input[@id='createLeadForm_generalProfTitle']").fill("QA Engineer");
 // 13. Fill Annual Revenue
    await page.locator("//input[@id='createLeadForm_annualRevenue']").fill("500000");
   // 14. Fill Department
    await page.locator("//input[@id='createLeadForm_departmentName']").fill("Testing");
  // 15. Fill Phone Number
    await page.locator("//input[@id='createLeadForm_primaryPhoneNumber']").fill("9876543210");
// 16. Click Create Lead button
    await page.locator("//input[@name='submitButton']").click();
 // Verify lead creation
    await expect(page.locator("//span[text()='View Lead']")).toBeVisible();

});
