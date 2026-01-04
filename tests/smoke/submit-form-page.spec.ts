import { test, expect } from '@playwright/test';

test.describe('Smoke Tests - Submit Form Page', () => {
  test('Submit form page loads', async ({ page }) => {
    await page.goto('/');
    
    await page.locator('text=Forms').click();
    await page.waitForLoadState('domcontentloaded');
    
    await page.locator('span.text:has-text("Practice Form")').click();
    await page.waitForLoadState('domcontentloaded');
    
    await expect(page.locator('form')).toBeVisible();
    
    const submitButton = page.locator('button[type="submit"], button:has-text("Submit")').first();
    await expect(submitButton).toBeVisible();
  });
});

