import { test, expect } from '@playwright/test';

// A real-browser smoke test of the booking flow. It catches things jsdom
// cannot: native form behaviour, the hash router, and the date-driven time
// list rebuilding in a live DOM.
test('a visitor can book a table and reach the confirmation page', async ({ page }) => {
    await page.goto('/Capstone-react/#/booking');

    await page.getByLabel('Name').fill('John Smith');
    await page.getByLabel('Email').fill('john@example.com');
    // A date far in the future so it is never in the past.
    await page.getByLabel('Choose date').fill('2099-12-25');
    // Picking a date rebuilds the time list; take the first offered slot.
    await page.getByLabel('Choose time').selectOption({ index: 0 });
    await page.getByLabel('Number of guests').fill('2');

    await page.getByRole('button', { name: 'Make Your Reservation' }).click();

    await expect(page.getByRole('heading', { name: 'Booking Confirmed!' })).toBeVisible();
});

// The navigation collapses to a menu button on a narrow (phone) viewport.
test('the navigation collapses to a menu button on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/Capstone-react/');

    const toggle = page.getByRole('button', { name: 'Toggle menu' });
    await expect(toggle).toBeVisible();

    // Links are hidden until the menu is opened, then shown.
    await expect(page.getByRole('link', { name: 'Booking' })).toBeHidden();
    await toggle.click();
    await expect(page.getByRole('link', { name: 'Booking' })).toBeVisible();
});
