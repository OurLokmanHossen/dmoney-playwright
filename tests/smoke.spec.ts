import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

// Smoke Test 01: Verify Portal

test('Verify Portal is Accessible', async ({ page }) => {

    await page.goto('https://dmoneyportal.roadtocareer.net');

    await expect(
        page.getByRole('banner').getByRole('link', {
            name: 'Login',
            exact: true
        })
    ).toBeVisible();

    await expect(
        page.getByRole('banner').getByRole('link', {
            name: 'Sign Up',
            exact: true
        })
    ).toBeVisible();

});


// Smoke Test 02: Verify Admin Login

test('Verify Admin Login', async ({ page }) => {

    await page.goto('https://dmoneyportal.roadtocareer.net/login');

    const loginPage = new LoginPage(page);

    await loginPage.login('admin@dmoney.com', '1234');

    await expect(page).toHaveURL(/profile/);

    await expect(
        page.getByText('Admin Dashboard', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'User List' })
    ).toBeVisible();

});


// Smoke Test 03: Verify SYSTEM Login

test('Verify SYSTEM Login', async ({ page }) => {

    await page.goto('https://dmoneyportal.roadtocareer.net/login');

    const loginPage = new LoginPage(page);

    await loginPage.login('system@dmoney.com', '1234');

    await expect(page).toHaveURL(/profile/);

    await expect(
        page.getByText('Agent Dashboard', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('link', {
            name: 'Cash In',
            exact: true
        })
    ).toBeVisible();

});