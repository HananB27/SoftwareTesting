import { test, expect } from '@playwright/test';

test.describe('Functional Tests - Checkbox and Radio Button', () => {
  test('Checkbox selection', async ({ page }) => {
    await page.goto('/');
    
    await page.locator('text=Elements').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('span.text:has-text("Check Box")').click();
    await page.waitForLoadState('domcontentloaded');
    
    const expandButton = page.locator('button[title="Expand all"]').first();
    if (await expandButton.isVisible()) {
      await expandButton.click();
      await page.waitForTimeout(500);
    }
    
    const checkboxLabel = page.locator('label[for="tree-node-home"]').first();
    if (await checkboxLabel.isVisible()) {
      await checkboxLabel.click();
    } else {
      const checkbox = page.locator('input[type="checkbox"]').first();
      await checkbox.check({ force: true });
    }
    
    const checkbox = page.locator('input[id="tree-node-home"]');
    await expect(checkbox).toBeChecked();
    
    const successMessage = page.locator('text=/you have selected|checked/i');
    if (await successMessage.count() > 0) {
      await expect(successMessage.first()).toBeVisible();
    }
  });

  test('Radio button selection', async ({ page }) => {
    await page.goto('/', { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.locator('text=Elements').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('span.text:has-text("Radio Button")').click();
    await page.waitForLoadState('domcontentloaded');
    
    const radioLabel = page.locator('label[for="yesRadio"]').first();
    await radioLabel.click();
    
    const radioButton = page.locator('input[id="yesRadio"]');
    await expect(radioButton).toBeChecked();
    
    const selectionMessage = page.locator('text=/you have selected|Yes/i');
    await expect(selectionMessage.first()).toBeVisible({ timeout: 5000 });
  });
});

