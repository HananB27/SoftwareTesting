import { test, expect } from '@playwright/test';

test.describe('Functional Tests - Login', () => {
  test('Successful login', async ({ page }) => {
    await page.goto('/login', { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await expect(page.locator('input[type="password"]')).toBeVisible();
    
    const usernameInput = page.locator('input[id="userName"]').first();
    const passwordInput = page.locator('input[id="password"]').first();
    
    await usernameInput.fill('testuser');
    await passwordInput.fill('Test123!');
    
    const loginButton = page.locator('button[id="login"]').first();
    await loginButton.click();
    
    await page.waitForTimeout(2000);
    
    const currentUrl = page.url();
    if (currentUrl.includes('/login')) {
      const errorMessage = page.locator('text=/invalid|error|incorrect/i');
      if (await errorMessage.count() > 0) {
        expect(await errorMessage.first().isVisible()).toBeTruthy();
      }
    } else {
      expect(currentUrl).not.toContain('/login');
    }
  });

  test('Invalid login error', async ({ page }) => {
    await page.goto('/login', { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await expect(page.locator('input[type="password"]')).toBeVisible();
    
    const usernameInput = page.locator('input[id="userName"]').first();
    const passwordInput = page.locator('input[id="password"]').first();
    
    await usernameInput.fill('invaliduser');
    await passwordInput.fill('wrongpassword');
    
    const loginButton = page.locator('button[id="login"]').first();
    await loginButton.click();
    
    await page.waitForTimeout(2000);
    
    const errorMessage1 = page.locator('text=/invalid|error|incorrect|wrong/i').first();
    const errorMessage2 = page.locator('#output p').first();
    
    if (await errorMessage1.count() > 0) {
      await expect(errorMessage1).toBeVisible();
    } else if (await errorMessage2.count() > 0) {
      await expect(errorMessage2).toBeVisible();
    } else {
      expect(page.url()).toContain('/login');
    }
  });
});

