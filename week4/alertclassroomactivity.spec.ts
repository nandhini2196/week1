import { test } from "@playwright/test";
test("HandlePromptDialog", async ({ page }) => {
    await page.goto("https://www.leafground.com/alert.xhtml");
    page.on("dialog", async (dialog) => {
     console.log(dialog.type()); 
     console.log(dialog.message());
     await dialog.accept("Playwright");
    });
    await page.getByText("Prompt Dialog").click();
});

