import { test, expect } from '@playwright/test';

test('Navigate to Elitea.ai and verify Documentation page', async ({ page }) => {
  // Step 1: Navigate to the https://elitea.ai website
  await page.goto('https://elitea.ai');

  // Step 2: Click on the Documentation link
  const documentationLink = page.locator('a[href="/docs"]');
  await documentationLink.click();

  // Step 3: Wait until the URL contains "docs"
  await expect(page).toHaveURL(/.*docs/);

  // Close the browser after the test
  await page.context().browser()?.close();
});