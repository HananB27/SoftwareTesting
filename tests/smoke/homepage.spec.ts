import { test, expect } from '@playwright/test';

test.describe('Smoke Tests - Homepage', () => {
  test('Open homepage', async ({ page }) => {
    await page.goto('/');
    
    await expect(page).toHaveTitle(/DEMOQA/);
    
    await expect(page.locator('body')).toBeVisible();
    
    const response = await page.goto('/');
    const status = response?.status() || 0;
    expect(status).toBeGreaterThanOrEqual(200);
    expect(status).toBeLessThan(400);
  });
});

