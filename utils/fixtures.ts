import { request, test as baseTest, expect, Page } from '@playwright/test';
import { APIPage } from '../pageobjects/APIPage';
import { BasePage } from '../pageobjects/BasePage';
import { CalendarPage } from '../pageobjects/CalendarPage';
import { CartPage } from '../pageobjects/CartPage';
import { DashboardPage } from '../pageobjects/DashboardPage';
import { IframePage } from '../pageobjects/IframePage';
import { LoginPage } from '../pageobjects/LoginPage';
import { OrdersHistoryPage } from '../pageobjects/OrdersHistoryPage';
import { OrdersReviewPage } from '../pageobjects/OrdersReviewPage';
import { POManager } from '../pageobjects/POManager';
import { PopupPage } from '../pageobjects/PopupPage';
import { PageObjectFactory } from './pageObjectFactory';

export interface TestData {
  username: string;
  password: string;
  productName: string;
  orderedProductId: string;
  testEmail: string;
  adminEmail: string;
}

interface PageObjects {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  cartPage: CartPage;
  ordersHistoryPage: OrdersHistoryPage;
  ordersReviewPage: OrdersReviewPage;
  basePage: BasePage;
  popupPage: PopupPage;
  iframePage: IframePage;
  calendarPage: CalendarPage;
  apiPage: APIPage;
}

type TestFixtures = {
  authenticatedPage: Page;
  pages: PageObjects;
  testData: TestData;
  poManager: POManager;
};

function requiredEnvironmentValue(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const test = baseTest.extend<TestFixtures>({
  testData: async ({}, use) => {
    await use({
      username: requiredEnvironmentValue('PLAYWRIGHT_TEST_USER'),
      password: requiredEnvironmentValue('PLAYWRIGHT_TEST_PASSWORD'),
      productName: process.env.PLAYWRIGHT_TEST_PRODUCT ?? 'ADIDAS ORIGINAL',
      orderedProductId: process.env.PLAYWRIGHT_ORDERED_PRODUCT_ID ?? '',
      testEmail: process.env.PLAYWRIGHT_TEST_EMAIL ?? 'test@example.com',
      adminEmail: process.env.PLAYWRIGHT_ADMIN_EMAIL ?? 'admin@example.com',
    });
  },
  authenticatedPage: async ({ page, testData }, use) => {
    await page.goto('/client');
    await page.locator('input#userEmail').fill(testData.username);
    await page.locator('input#userPassword').fill(testData.password);
    await page.locator('input[value="Login"]').click();
    await expect(page.locator('.card-body').first()).toBeVisible({ timeout: 10_000 });
    await use(page);
  },
  pages: async ({ page }, use) => {
    const factory = new PageObjectFactory(page);
    await use(factory.getAllPages());
  },
  poManager: async ({ page }, use) => {
    await use(new POManager(page));
  },
});

export { expect, Page, request };
