import { test, expect, request } from '../utils/fixtures';
import { APIUtils } from '../utils/APiUtils';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'https://rahulshettyacademy.com';
const fakeOrdersResponse = { data: [], message: 'No Orders' };

test.describe.configure({ lock: 'shared-ecom-demo-account' });

test('@API @offline API mock fulfills the configured status and body', async ({
  page,
  pages: { apiPage },
}) => {
  await apiPage.mockRoute('/api/mock-orders', 201, { message: 'created' });
  await page.route('https://example.test/', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<button id="load">Load</button><output></output><script>document.querySelector("#load").onclick = async () => { const response = await fetch("/api/mock-orders"); document.querySelector("output").textContent = `${response.status}:${(await response.json()).message}`; };</script>',
    }),
  );
  await page.goto('https://example.test/');
  await page.getByRole('button', { name: 'Load' }).click();
  await expect(page.locator('output')).toHaveText('201:created');
});

test('@SP Place the order with mocked API', async ({ page, testData }) => {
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
        country: 'India',
        productOrderedId: testData.orderedProductId || '6262e95ae26b7e1a10e89bf0',
      }],
    });

    await page.addInitScript((token: string) => {
      window.localStorage.setItem('token', token);
    }, order.token);
    await page.route('**/api/ecom/order/get-orders-for-customer/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(fakeOrdersResponse),
      });
    });

    await page.goto('/client');
    const ordersResponse = page.waitForResponse((response) =>
      response.url().includes('/api/ecom/order/get-orders-for-customer/'),
    );
    await page.getByRole('button', { name: /my orders/i }).click();
    expect((await ordersResponse).status()).toBe(200);
    await expect(page.locator('.mt-4')).toContainText('No Orders');
  } finally {
    await apiContext.dispose();
  }
});
