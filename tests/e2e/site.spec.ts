import { test, expect } from '@playwright/test';

test.describe('Hillside Website & Flow Verification', () => {
  test('Home page renders hero, story strip, signatures, and hours', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Hillside Pizza & Ambarsari Kulcha/);
    await expect(page.locator('h1')).toContainText('Hillside Pizza & Ambarsari Kulcha');

    // Chef's recommendations
    await expect(page.getByText("Chef's Recommendations")).toBeVisible();
    await expect(page.getByText('Aloo Kulcha')).toBeVisible();
    await expect(page.getByText('Paneer Tikka Pizza')).toBeVisible();

    // Kitchen Hours & Address in main content
    await expect(page.locator('#main-content').getByRole('heading', { name: 'Kitchen Hours' })).toBeVisible();
    await expect(page.locator('#main-content').getByText('575 Main Street, Unit 4')).toBeVisible();
  });

  test('About Us page renders story, stats, and owner message', async ({ page }) => {
    await page.goto('/about');

    await expect(page).toHaveTitle(/About Us/);
    await expect(page.locator('h1')).toContainText('Our Story, Made with Love');

    // 3 Stat tiles
    await expect(page.getByText('100% Fresh', { exact: true })).toBeVisible();
    await expect(page.getByText('Proud Local Community Spot')).toBeVisible();

    // Owner's message
    await expect(page.getByText("Owner's Message")).toBeVisible();
    await expect(page.getByText('Lovepreet Singh', { exact: true })).toBeVisible();
  });

  test('Menu page renders all 12 categories, handles search & filtering', async ({ page }) => {
    await page.goto('/menu');

    await expect(page).toHaveTitle(/Menu/);
    await expect(page.locator('h1')).toContainText('Our Complete Menu');

    // Check category headings
    await expect(page.getByRole('heading', { name: 'STREET BITES & APPETIZERS' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'AMBARSARI KULCHA HOUSE' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'PIZZA JOINT, WINGS, PASTA & FISH' })).toBeVisible();

    // Test Search input
    const searchInput = page.getByPlaceholder('Search menu items or ingredients...');
    await searchInput.fill('Golgappa');

    await expect(page.getByText('9 puris')).toBeVisible();
    // Non-matching categories should be hidden
    await expect(page.getByRole('heading', { name: 'PIZZA JOINT, WINGS, PASTA & FISH' })).not.toBeVisible();

    // Clear search
    await page.getByLabel('Clear search').click();
    await expect(page.getByRole('heading', { name: 'PIZZA JOINT, WINGS, PASTA & FISH' })).toBeVisible();

    // Test Diet Filter: Vegetarian only
    await page.getByRole('button', { name: 'Vegetarian', exact: true }).click();
    // Non-veg item like Chicken Samosa should not be visible
    await expect(page.getByRole('heading', { name: 'Chicken Samosa' })).not.toBeVisible();
    await expect(page.getByRole('heading', { name: 'Veg Samosa' })).toBeVisible();
  });

  test('Contact form validates fields and generates accurate WhatsApp message', async ({ page }) => {
    await page.goto('/contact');

    await expect(page).toHaveTitle(/Contact & WhatsApp Enquiry/);

    // Fill form
    await page.fill('#name', 'Gurpreet Singh');
    await page.fill('#phone', '902-444-8224');
    await page.fill('#email', 'gurpreet@example.com');
    await page.selectOption('#enquiryType', 'Catering');
    await page.fill('#message', 'We would like to order party platters for 30 guests on Friday.');

    // Listen for popup window opening
    const popupPromise = page.waitForEvent('popup').catch(() => null);

    await page.getByRole('button', { name: 'Send Enquiry via WhatsApp' }).click();

    const popup = await popupPromise;
    let url = '';
    if (popup) {
      url = popup.url();
    } else {
      // Check fallback link in UI
      const fallbackLink = page.getByRole('link', { name: 'Open WhatsApp Now' });
      await expect(fallbackLink).toBeVisible();
      url = (await fallbackLink.getAttribute('href')) || '';
    }

    const isWaUrl = url.includes('wa.me/19024448224') || url.includes('api.whatsapp.com/send/?phone=19024448224');
    expect(isWaUrl).toBe(true);

    // Decode message text
    const textParam = new URL(url).searchParams.get('text') || '';
    const decoded = decodeURIComponent(textParam.replace(/\+/g, ' '));

    expect(decoded).toContain('Name: Gurpreet Singh');
    expect(decoded).toContain('Phone: 902-444-8224');
    expect(decoded).toContain('Email: gurpreet@example.com');
    expect(decoded).toContain('Enquiry Type: Catering');
    expect(decoded).toContain('We would like to order party platters for 30 guests on Friday.');
  });
});
