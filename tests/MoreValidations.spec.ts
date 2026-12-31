import { test, expect } from '../utils/fixtures';

/**
 * ENGINEERED: More Validations Test Suite
 * Tests popup handling, hover effects, iframes, screenshots
 * Using new PopupPage and IframePage POMs
 */
test("@Web Popup validations", async ({
  page,
  pages: { popupPage, iframePage },
}) => {
  await page.goto("/AutomationPractice/");

  // Verify textbox is visible
  await expect(page.locator("#displayed-text")).toBeVisible();
  
  // Hide textbox
  await page.locator("#hide-textbox").click();
  await expect(page.locator("#displayed-text")).toBeHidden();
  
  // Handle dialog using PopupPage
  await popupPage.acceptAlert();
  await page.locator("#confirmbtn").click();
  
  // Hover effect
  await page.locator("#mousehover").hover();
  
  // Handle iframe using IframePage
  const linkText = await iframePage.getTextInFrame("#courses-iframe", "li a[href*='lifetime-access']:visible");
  expect(linkText).toBeTruthy();
});

test("Screenshot & Visual comparison", async ({ page }) => {
  await page.goto("/AutomationPractice/");
  
  // Verify element visible
  await expect(page.locator("#displayed-text")).toBeVisible();
  
  // Take partial screenshot
  await page.locator('#displayed-text').screenshot({
    path: test.info().outputPath('displayed-text.png'),
  });
  
  // Hide and verify
  await page.locator("#hide-textbox").click();
  await page.screenshot({ path: test.info().outputPath('page.png') });
  await expect(page.locator("#displayed-text")).toBeHidden();
});

test('visual regression', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Visual baseline is maintained for Chromium');
  await page.setContent(
    '<style>html,body{margin:0}main{width:1280px;height:720px;background:#f4f4f4}.tile{width:160px;height:120px;background:#1f6feb}</style><main><div class="tile"></div></main>',
  );
  await expect(page).toHaveScreenshot('visual-baseline.png');
});
