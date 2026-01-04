import { test, expect } from '@playwright/test';

test.describe('Smoke Tests - Login Page', () => {
  test('Login page loads', async ({ page }) => {
    await page.goto('/login');
    
    await page.waitForLoadState('domcontentloaded');
    
    await expect(page.locator('input[type="text"], input[type="email"]').first()).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    
    const loginButton = page.locator('button:has-text("Login"), button[type="submit"]').first();
    await expect(loginButton).toBeVisible();
  });
});

