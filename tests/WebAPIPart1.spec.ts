import { test, expect, request } from '../utils/fixtures';
import { APIUtils } from '../utils/APiUtils';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'https://rahulshettyacademy.com';

test.describe.configure({ lock: 'shared-ecom-demo-account' });

test('@API Place an order through the API and verify it in the UI', async ({ page, testData }) => {
  const apiContext = await request.newContext();
  try {
    const apiUtils = new APIUtils(
      apiContext,
      {
        userEmail: testData.username,
        userPassword: testData.password,
      },
      baseURL,
    );
    const order = await apiUtils.createOrder({
      orders: [{
        country: 'Cuba',
        productOrderedId: testData.orderedProductId || '6262e95ae26b7e1a10e89bf0',
      }],
    });

    await page.addInitScript((token: string) => {
      window.localStorage.setItem('token', token);
    }, order.token);
    await page.goto('/client');
    await page.locator("button[routerlink*='myorders']").click();
    await expect(page.locator('tbody')).toBeVisible();

    const orderRow = page.locator('tbody tr').filter({
      has: page.locator('th', { hasText: order.orderId }),
    });
    await expect(orderRow).toHaveCount(1);
    await orderRow.getByRole('button').first().click();
    await expect(page.locator('.col-text')).toContainText(order.orderId);
  } finally {
    await apiContext.dispose();
  }
});
