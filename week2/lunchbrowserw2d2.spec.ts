
import { test, chromium, webkit } from "@playwright/test";

test("Launch RedBus in Edge and Flipkart in WebKit", async () => {

    // Launch Edge browser
    const edgeBrowser = await chromium.launch({
        channel: "msedge",
        headless: false
    });

    // Create Edge browser context and page
    const edgePage = await edgeBrowser.newPage();

    // Navigate to RedBus
    await edgePage.goto("https://www.redbus.in");

    // Print title and URL
    console.log("RedBus Page Title:", await edgePage.title());
    console.log("RedBus Page URL:", edgePage.url());


    // Launch WebKit browser
    const webkitBrowser = await webkit.launch({
        headless: false
    });

    // Create WebKit browser context and page
    const webkitPage = await webkitBrowser.newPage();

    // Navigate to Flipkart
    await webkitPage.goto("https://www.flipkart.com");

    // Print title and URL
    console.log("Flipkart Page Title:", await webkitPage.title());
    console.log("Flipkart Page URL:", webkitPage.url());


    // Close browsers
    await edgeBrowser.close();
    await webkitBrowser.close();

});
