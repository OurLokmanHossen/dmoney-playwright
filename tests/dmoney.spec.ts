import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { AdminPage } from './pages/AdminPage';
import { SystemPage } from './pages/SystemPage';
import { AgentPage } from './pages/AgentPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import * as fs from 'node:fs';


// Dynamic Agent Information

const uniqueId = Date.now();

const agentEmail = `mhlokman9+${uniqueId}@gmail.com`;
const agentPhone = `017${uniqueId.toString().slice(-8)}`;
const agentNid = uniqueId.toString().slice(-10);

const agentPassword = 'Agent@1234';
const newAgentPassword = 'Agent@5678';

// Run tests sequentially
test.describe.configure({
    mode: 'serial',
    retries: 0
});


// Test Case 01: Admin Login

test('Verify Admin Login', async ({ page }) => {

    await page.goto('https://dmoneyportal.roadtocareer.net');

    await page.getByRole('banner')
        .getByRole('link', { name: 'Login', exact: true })
        .click();

    const loginPage = new LoginPage(page);

    await loginPage.login('admin@dmoney.com', '1234');

    await expect(page).toHaveURL(/profile/);

    await expect(page.getByText('Admin Dashboard', {
        exact: true
    })).toBeVisible();

    await expect(page.getByRole('link', {
        name: 'User List'
    })).toBeVisible();

});


// Test Case 02: Agent Registration

test('Register a new Agent', async ({ page }) => {

    const registrationPage = new RegistrationPage(page);

    await registrationPage.openSignUp();

    await registrationPage.register(
        'Test Agent',
        agentEmail,
        agentPassword,
        agentPhone,
        agentNid
    );

    await expect(page).toHaveURL(/login/);

    console.log('Registered Email:', agentEmail);
    console.log('Registered Phone:', agentPhone);

});

// Test Case 03: Agent Activation

test('Verify Admin User List', async ({ page }) => {

    await page.goto('https://dmoneyportal.roadtocareer.net');

    await page.getByRole('banner')
        .getByRole('link', { name: 'Login', exact: true })
        .click();

    const loginPage = new LoginPage(page);

    await loginPage.login('admin@dmoney.com', '1234');

    await expect(page).toHaveURL(/profile/);

    const adminPage = new AdminPage(page);

    // Open User List
    await adminPage.openUserList();

    // Search Agent
    await adminPage.selectSearchByEmail();

    await adminPage.searchAgent(agentEmail);

    // Find Agent row
    const agentRow = page.getByRole('row')
        .filter({ hasText: agentEmail });

    // Verify Agent exists
    await expect(agentRow).toBeVisible();

    // Verify PENDING status
    await expect(
        agentRow.getByText('PENDING', { exact: true })
    ).toBeVisible();

    // View Agent details
    await adminPage.viewAgent(agentEmail);

    // Activate Agent
    await adminPage.activateAgent();

    // Verify ACTIVE status
    await expect(
        page.getByText('ACTIVE', { exact: true })
    ).toBeVisible();

    // Reload page
    await page.reload();

    // Verify ACTIVE status after reload
    await expect(
        page.getByText('ACTIVE', { exact: true })
    ).toBeVisible();

});


// Test Case 04: SYSTEM Login and Deposit

test('Verify SYSTEM Login and Deposit', async ({ page }) => {

    await page.goto('https://dmoneyportal.roadtocareer.net');

    await page.getByRole('banner')
        .getByRole('link', { name: 'Login', exact: true })
        .click();

    const loginPage = new LoginPage(page);

    await loginPage.login('system@dmoney.com', '1234');

    await expect(page).toHaveURL(/profile/);

    await expect(
        page.getByText('Agent Dashboard', { exact: true })
    ).toBeVisible();

    await expect(
        page.getByLabel('Email Address')
    ).toHaveValue('system@dmoney.com');

    const systemPage = new SystemPage(page);

    // Open Cash In
    await systemPage.openCashIn();

    // Deposit 2000 Tk
    await systemPage.deposit(agentPhone, '2000');

    // Verify deposit success
    await expect(
        page.getByText('SYSTEM deposit to Agent successful', {
            exact: true
        })
    ).toBeVisible();

    // Verify amount
    await expect(
        page.getByText('৳ 2000.00', { exact: true })
    ).toBeVisible();

    // Verify transaction ID label
    await expect(
        page.getByText('Transaction ID', { exact: true })
    ).toBeVisible();

});

// Test Case 05: Agent Login and Balance

test('Verify Agent Login and Balance', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto(
        'https://dmoneyportal.roadtocareer.net'
    );

    await page.getByRole('banner')
        .getByRole('link', {
            name: 'Login',
            exact: true
        })
        .click();

    const loginPage = new LoginPage(page);

    // Automatic OTP Login
    await loginPage.loginWithOTP(
        agentEmail,
        agentPassword
    );

    // Verify Login
    await expect(page).toHaveURL(/profile/);

    // Verify Dashboard
    await expect(
        page.getByText('Agent Dashboard', {
            exact: true
        })
    ).toBeVisible();

    // Verify Balance
    await expect(
        page.getByLabel('Current Balance (BDT)')
    ).toHaveValue('2000.00');

});

// Test Case 06: Agent to Customer Deposit

test('Verify Agent to Customer Deposit', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto('https://dmoneyportal.roadtocareer.net');

    await page.getByRole('banner')
        .getByRole('link', {
            name: 'Login',
            exact: true
        }).click();

    const loginPage = new LoginPage(page);

    await loginPage.loginWithOTP(
        agentEmail,
        agentPassword
    );

    await expect(page).toHaveURL(/profile/);

    // Verify initial balance
    await expect(
        page.getByLabel('Current Balance (BDT)')
    ).toHaveValue('2000.00');

    const agentPage = new AgentPage(page);

    await agentPage.openCashIn();

    await agentPage.deposit('01817688884', '500');
    // Verify deposit success
    await expect(
        page.getByText('Deposit successful', { exact: true })
    ).toBeVisible();

    // Verify deposit amount
    await expect(
        page.getByText('৳ 500.00', { exact: true })
    ).toBeVisible();

    // Verify Transaction ID label
    await expect(
        page.getByText('Transaction ID', { exact: true })
    ).toBeVisible();

    // Open Agent Profile
    await page.goto(
        'https://dmoneyportal.roadtocareer.net/profile'
    );

    // Verify updated balance
    await expect(
        page.getByLabel('Current Balance (BDT)')
    ).toHaveValue('1512.50');



});

// Verify Updated Agent Balance

test('Verify Updated Agent Balance', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto('https://dmoneyportal.roadtocareer.net');

    await page.getByRole('banner')
        .getByRole('link', {
            name: 'Login',
            exact: true
        }).click();

    const loginPage = new LoginPage(page);

    await loginPage.loginWithOTP(agentEmail, agentPassword);

    await expect(page).toHaveURL(/profile/);

    await expect(
        page.getByLabel('Current Balance (BDT)')
    ).toHaveValue('1512.50');

});

// Test Case 08: Agent Password Reset

test('Verify Agent Password Reset', async ({ page }) => {

    test.setTimeout(120000);

    const resetPage = new ResetPasswordPage(page);

    await resetPage.requestReset(agentEmail);

    await expect(page).toHaveURL(/reset-password/);

    await expect(
        page.getByText('Set New Password', {
            exact: true
        })
    ).toBeVisible();

    await resetPage.resetPassword(newAgentPassword);

    await expect(page).toHaveURL(/\/login/);

});

// Test Case 09: Negative Testing

test('Verify Login Fails with Old Password', async ({ page }) => {

    await page.goto(
        'https://dmoneyportal.roadtocareer.net/login'
    );

    const loginPage = new LoginPage(page);

    await loginPage.login(agentEmail, agentPassword);

    await expect(
        page.getByText(
            'Login failed. Please input correct email/phone number or password.',
            { exact: true }
        )
    ).toBeVisible();

    await expect(page).toHaveURL(/\/login/);

});

// Test Case 10: Login with New Password

test('Verify Login with New Password', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto(
        'https://dmoneyportal.roadtocareer.net/login'
    );

    const loginPage = new LoginPage(page);

    await loginPage.loginWithOTP(
        agentEmail,
        newAgentPassword
    );

    await expect(page).toHaveURL(/profile/);

    await expect(
        page.getByText('Agent Dashboard', {
            exact: true
        })
    ).toBeVisible();

});

// Test Case 11: Self Statement and CSV Export

test('Verify Agent Self Statement', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto(
        'https://dmoneyportal.roadtocareer.net/login'
    );

    const loginPage = new LoginPage(page);

    await loginPage.loginWithOTP(
        agentEmail,
        newAgentPassword
    );

    await page.getByRole('link', {
        name: 'Self Statement',
        exact: true
    }).click();

    await expect(page).toHaveURL(/self-statement/);

    // Set transaction date range
    const today = new Date().toLocaleDateString('en-CA', {
        timeZone: 'Asia/Dhaka'
    });

    const yesterday = new Date(Date.now() - 86400000)
        .toLocaleDateString('en-CA', {
            timeZone: 'Asia/Dhaka'
        });

    await page.getByLabel('From Date').fill(yesterday);
    await page.getByLabel('To Date').fill(today);

    // Verify transaction history
    await expect(
        page.getByText('Transaction History (Total: 2)')
    ).toBeVisible();

    // Verify SYSTEM transaction
    const systemRow = page.getByRole('row')
        .filter({ hasText: 'Top-up from SYSTEM' });

    await expect(systemRow).toContainText('2000.00');

    // Verify customer deposit transaction
    const depositRow = page.getByRole('row')
        .filter({ hasText: 'Deposit Commission' });

    await expect(depositRow).toContainText('500.00');
    await expect(depositRow).toContainText('12.50');
    await expect(depositRow).toContainText('1512.50');

    // Extract table data
    const rows = await page.locator('table tr').all();

    const csvRows: string[] = [];

    for (const row of rows) {

        const cells = await row
            .locator('th, td')
            .allTextContents();

        if (cells.length > 0) {
            csvRows.push(
                cells.map(cell =>
                    `"${cell.trim().replace(/"/g, '""')}"`
                ).join(',')
            );
        }
    }

    // Create CSV file
    const date = new Date().toLocaleDateString('en-CA', {
        timeZone: 'Asia/Dhaka'
    });

    const fileName = `self_statement_${date}.csv`;

    fs.writeFileSync(fileName, csvRows.join('\n'));

    expect(fs.existsSync(fileName)).toBeTruthy();

    console.log('CSV file saved:', fileName);

});

// Test Case 12: Verify Agent Logout

test('Verify Agent Logout', async ({ page }) => {

    test.setTimeout(120000);

    await page.goto(
        'https://dmoneyportal.roadtocareer.net/login'
    );

    const loginPage = new LoginPage(page);

    await loginPage.loginWithOTP(
        agentEmail,
        newAgentPassword
    );

    await expect(page).toHaveURL(/profile/);

    // Open profile menu
    await page.getByRole('banner')
        .getByText('Test', { exact: true })
        .click();

    // Click Logout
    await page.getByText(/Logout/i)
        .click({ timeout: 5000 });

    // Verify logout
    await expect(page).toHaveURL(/\/login/);

});