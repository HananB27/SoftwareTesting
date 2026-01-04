import { test, expect } from '@playwright/test';

test.describe('Functional Tests - Alerts', () => {
  test('Handle alert', async ({ page }) => {
    await page.goto('/');
    
    await page.locator('text=Alerts, Frame & Windows').click();
    await page.waitForLoadState('domcontentloaded');
    
    await page.locator('span.text:has-text("Alerts")').click();
    await page.waitForLoadState('domcontentloaded');
    
    page.on('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toContain('You clicked a button');
      await dialog.accept();
    });
    
    await page.locator('button:has-text("Click me"), button[id*="alertButton"]').first().click();
    
    await page.waitForTimeout(500);
  });
});

