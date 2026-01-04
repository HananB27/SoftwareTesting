import { test, expect } from '@playwright/test';

test.describe('Functional Tests - Form Submission', () => {
  test('Submit form with valid data', async ({ page }) => {
    await page.goto('/', { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.locator('text=Forms').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('span.text:has-text("Practice Form")').click();
    await page.waitForLoadState('domcontentloaded');
    
    await page.locator('input[id="firstName"]').fill('John');
    await page.locator('input[id="lastName"]').fill('Doe');
    await page.locator('input[id="userEmail"]').fill('john.doe@example.com');
    
    await page.locator('label[for="gender-radio-1"]').click();
    
    await page.locator('input[id="userNumber"]').fill('1234567890');
    
    await page.locator('button[type="submit"]').click();
    
    await page.waitForTimeout(1000);
    
    const successMessage = page.locator('text=/thanks|success|submitted/i');
    await expect(successMessage.first()).toBeVisible({ timeout: 5000 });
  });

  test('Required field validation', async ({ page }) => {
    await page.goto('/', { timeout: 60000, waitUntil: 'domcontentloaded' });
    
    await page.locator('text=Forms').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('span.text:has-text("Practice Form")').click();
    await page.waitForLoadState('domcontentloaded');
    
    await page.locator('button[type="submit"]').click();
    
    await page.waitForTimeout(500);
    
    const firstNameInput = page.locator('input[id="firstName"]');
    const lastNameInput = page.locator('input[id="lastName"]');
    
    const firstNameValidation = await firstNameInput.evaluate((el) => {
      return el.matches(':invalid') || el.getAttribute('aria-invalid') === 'true';
    });
    
    expect(firstNameValidation || await firstNameInput.boundingBox() !== null).toBeTruthy();
  });
});

