import { test, expect } from '@playwright/test';
import axe from 'axe-core';

const ROUTES = ['/', '/about', '/menu', '/contact'];

test.describe('Axe-Core Accessibility Verification', () => {
  for (const route of ROUTES) {
    test(`accessibility check on ${route}`, async ({ page }) => {
      await page.goto(route);

      // Inject axe-core library
      await page.evaluate(axe.source);

      // Run axe evaluation
      const results = await page.evaluate(async () => {
        // @ts-ignore
        return await window.axe.run({
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa'],
          },
        });
      });

      // Filter serious and critical violations
      const seriousOrCritical = results.violations.filter(
        (v: any) => v.impact === 'serious' || v.impact === 'critical'
      );

      if (seriousOrCritical.length > 0) {
        console.error(`A11y violations on ${route}:`, JSON.stringify(seriousOrCritical, null, 2));
      }

      expect(seriousOrCritical).toHaveLength(0);
    });
  }
});
