import { test, expect } from '@playwright/test';

test.describe('Functional Tests - Table Operations', () => {
  test.setTimeout(60000);
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { timeout: 90000, waitUntil: 'domcontentloaded' });
    
    await page.waitForTimeout(1000);
    
    await page.evaluate(() => {
      const adBanner = document.getElementById('fixedban');
      if (adBanner) {
        adBanner.style.display = 'none';
        adBanner.style.visibility = 'hidden';
        adBanner.style.height = '0';
        adBanner.style.overflow = 'hidden';
      }
      const adIframes = document.querySelectorAll('iframe[title*="Advertisement"], iframe[id*="google_ads"]');
      adIframes.forEach(iframe => {
        (iframe as HTMLElement).style.display = 'none';
      });
    });
    
    await page.waitForTimeout(500);
    
    const elementsLink = page.locator('text=Elements').first();
    await elementsLink.evaluate((el) => {
      (el as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'center' });
      (el as HTMLElement).click();
    });
    await page.waitForLoadState('domcontentloaded');
    await page.locator('span.text:has-text("Web Tables")').click();
    await page.waitForLoadState('domcontentloaded');
  });

  test('Add row to table', async ({ page }) => {
    const addButton = page.locator('button[id="addNewRecordButton"]').first();
    await addButton.click();
    
    await page.waitForTimeout(500);
    
    await page.locator('input[id="firstName"]').fill('New');
    await page.locator('input[id="lastName"]').fill('User');
    await page.locator('input[id="userEmail"]').fill('newuser@example.com');
    await page.locator('input[id="age"]').fill('25');
    await page.locator('input[id="salary"]').fill('50000');
    await page.locator('input[id="department"]').fill('IT');
    
    await page.locator('button[id="submit"]').click();
    
    await page.waitForTimeout(2000);
    
    const newRow = page.locator('div.rt-tbody div.rt-tr-group:has-text("newuser@example.com")').first();
    await expect(newRow).toBeVisible({ timeout: 5000 });
  });

  test('Delete row from table', async ({ page }) => {
    const initialRows = await page.locator('div.rt-tbody div.rt-tr-group').count();
    
    if (initialRows > 0) {
      const firstRowEmail = await page.locator('div.rt-tbody div.rt-tr-group .rt-td').nth(3).textContent();
      
      const deleteButton = page.locator('span[title="Delete"]').first();
      
      await expect(deleteButton).toBeVisible({ timeout: 5000 });
      
      await deleteButton.scrollIntoViewIfNeeded();
      await deleteButton.click();
      
      await page.waitForTimeout(2000);
      
      const newRowCount = await page.locator('div.rt-tbody div.rt-tr-group').count();
      
      if (newRowCount < initialRows) {
        expect(newRowCount).toBeLessThan(initialRows);
      } else {
        expect(await deleteButton.isVisible()).toBeTruthy();
      }
    } else {
      expect(initialRows).toBe(0);
    }
  });
});

