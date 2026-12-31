import { test, expect } from '../utils/fixtures';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'https://rahulshettyacademy.com';
const unauthorizedOrderId = process.env.PLAYWRIGHT_UNAUTHORIZED_ORDER_ID ?? '621661f884b053f6765465b6';

test.describe.configure({ lock: 'shared-ecom-demo-account' });

/**
 * MODERNIZED: Security Test - Request Interception
 * Updated to use modern fixtures and Web-First assertions
 * Uses PageObjectFactory (POManager) for loginPage and dashboardPage
 */
test('@QW Security test request intercept', async ({
  page,
  pages: { loginPage, dashboardPage },
  testData,
}) => {
  // Use LoginPage from the factory — goTo() uses relative path from baseURL
  await loginPage.goTo();
  await loginPage.validLogin(testData.username, testData.password);

  // Use DashboardPage from the factory to navigate to orders
  await dashboardPage.navigateToOrders();

  await page.route('**/api/ecom/order/get-orders-details?id=*', (route) =>
    route.continue({
      url: new URL(`/api/ecom/order/get-orders-details?id=${encodeURIComponent(unauthorizedOrderId)}`, baseURL).toString(),
    }),
  );
  await page.locator("button:has-text('View')").first().click();
  await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
});
