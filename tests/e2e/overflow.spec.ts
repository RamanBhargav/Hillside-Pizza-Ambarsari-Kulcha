import { test, expect } from '@playwright/test';

const WIDTHS = [320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440, 1920];
const ROUTES = ['/', '/about', '/menu', '/contact'];

test.describe('Zero Horizontal Overflow Checks', () => {
  for (const width of WIDTHS) {
    for (const route of ROUTES) {
      test(`no horizontal overflow on ${route} at ${width}px width`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(route);

        // Check if documentElement scrollWidth > clientWidth
        const hasOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });

        expect(hasOverflow).toBe(false);
      });
    }
  }
});
