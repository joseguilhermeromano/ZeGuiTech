import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home page loads with the hero heading visible', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'José Romano' })).toBeVisible();
});

test('theme toggle switches the html element between light and dark', async ({ page }) => {
  await page.goto('/');

  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: /switch to (dark|light) theme/i });

  const initiallyDark = await html.evaluate((el) => el.classList.contains('dark'));

  await toggle.click();
  await expect(async () => {
    const isDarkNow = await html.evaluate((el) => el.classList.contains('dark'));
    expect(isDarkNow).toBe(!initiallyDark);
  }).toPass();
});

test('home page has no automatically detectable accessibility violations', async ({ page }) => {
  await page.goto('/');

  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

  expect(accessibilityScanResults.violations).toEqual([]);
});
