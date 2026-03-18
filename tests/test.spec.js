import { test, expect } from '@playwright/test';

test.describe('Calculator App Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://qainterview.pythonanywhere.com/');
  });

  test('Verify page loads correctly', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'The greatest factorial' })).toBeVisible();
  });


  test('Valid input calculation', async ({ page }) => {
    await page.fill('input[type="text"]', '5');
    await page.click('button:has-text("Calculate")');

    const result = await page.locator('#result');
      await page.getByRole('textbox', { name: 'Enter an integer' }).click(); // adjust based on app
  });

   test('Valid input with value 12', async ({ page }) => {
    await page.fill('input[type="text"]', '12');
    await page.click('button:has-text("Calculate")');

    const result = await page.locator('#result');
    await page.getByRole('textbox', { name: 'Enter an integer' }).click();
  });

   test('Valid input with negative number -3', async ({ page }) => {
    await page.fill('input[type="text"]', '-3');
    await page.click('button:has-text("Calculate")');
  });
  
    test('Valid input calculation with large number', async ({ page }) => {
    await page.fill('input[type="text"]', '510');
    await page.click('button:has-text("Calculate")');

    const result = await page.locator('#result');
      await page.getByRole('textbox', { name: 'Enter an integer' }).click();
  });

  test('Invalid input', async ({ page }) => {
    await page.fill('input[type="text"]', 'abc');
    await page.click('button:has-text("Calculate")');

      await page.getByRole('textbox', { name: 'Enter an integer' }).click();
  });

  test('Empty input validation', async ({ page }) => {
    await page.click('button:has-text("Calculate")');

      await page.getByRole('textbox', { name: 'Enter an integer' }).click();;
  });

    test('Terms and Conditions link navigation', async ({ page }) => {
    await page.getByRole('link', { name: 'Terms and Conditions' }).click();

    await expect(page.getByText('This is the privacy document')).toBeVisible();
    await page.goto('https://qainterview.pythonanywhere.com/');
  });

  test('About link navigation', async ({ page }) => {
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page.getByText('About the QA interview application')).toBeVisible();
    await page.goto('https://qainterview.pythonanywhere.com/');
  });

  test('Privacy link navigation', async ({ page }) => {
  await page.getByRole('link', { name: 'Privacy' }).click();
  await expect(page.getByText('This is the terms and')).toBeVisible();
});

});
