import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Contact Form Tests', () => {
  test('Contact form validation and submission', async ({ page }) => {
    await page.goto('http://localhost:8080/pages/contact.html');

    // Test invalid submission with empty fields
    await page.click('button[type="submit"]');
    await expect(page.locator('#live-region')).toHaveText('Please enter a message.');

    // Fill name, leave email invalid
    await page.fill('input[name="name"]', 'Test Name');
    await page.fill('input[name="email"]', 'invalid-email');
    await page.fill('textarea[name="message"]', 'Test message');
    await page.click('button[type="submit"]');
    await expect(page.locator('#live-region')).toHaveText('Please enter a valid email address.');

    // Fill valid email and submit
    await page.fill('input[name="email"]', 'test@example.com');
    await page.click('button[type="submit"]');
    await expect(page.locator('#live-region')).toHaveText('Thank you for your message! We will get back to you soon.');
  });

  test('Accessibility check for index.html', async ({ page }) => {
    await page.goto('http://localhost:8080/');
    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
