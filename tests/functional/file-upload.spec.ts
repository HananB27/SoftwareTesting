import { test, expect } from '@playwright/test';
import { writeFileSync, unlinkSync } from 'fs';
import { join } from 'path';

test.describe('Functional Tests - File Upload', () => {
  test('Upload file', async ({ page }) => {
    await page.goto('/');
    
    await page.locator('text=Elements').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('span.text:has-text("Upload and Download")').click();
    await page.waitForLoadState('domcontentloaded');
    
    const testFilePath = join(process.cwd(), 'test-file.txt');
    writeFileSync(testFilePath, 'This is a test file for upload');
    
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(testFilePath);
    
    await page.waitForTimeout(1000);
    
    const uploadMessage = page.locator('text=/test-file|uploaded|success/i');
    await expect(uploadMessage.first()).toBeVisible({ timeout: 5000 });
    
    try {
      unlinkSync(testFilePath);
    } catch (e) {
    }
  });
});

