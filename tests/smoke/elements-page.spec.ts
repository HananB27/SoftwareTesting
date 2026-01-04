import { test, expect } from '@playwright/test';

test.describe('Smoke Tests - Elements Page', () => {
  test.setTimeout(60000);
  
  test('Elements page loads', async ({ page }) => {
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
    
    await expect(page).toHaveURL(/.*elements/);
    
    await expect(page.locator('text=Elements')).toBeVisible();
  });
});

