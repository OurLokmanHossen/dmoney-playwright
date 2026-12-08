import { Page } from '@playwright/test';
import { getGmailOTP } from '../utils/GmailOTP';

export class LoginPage {

    page: Page;

    constructor(browserPage: Page) {
        this.page = browserPage;
    }

    async login(email: string, password: string) {

        await this.page
            .getByLabel('Email or Phone Number')
            .fill(email);

        await this.page
            .getByLabel('Password')
            .fill(password);

        await this.page
            .getByRole('button', { name: 'Login' })
            .click();
    }

    async loginWithOTP(email: string, password: string) {

        const requestedAt = Date.now();

        await this.login(email, password);

        await this.page
            .getByLabel('Enter 4-Digit OTP')
            .waitFor({ state: 'visible' });

        const otp = await getGmailOTP(
            email,
            requestedAt
        );

        await this.page
            .getByLabel('Enter 4-Digit OTP')
            .fill(otp);

        await this.page
            .getByRole('button', { name: /Verify OTP/i })
            .click();
    }
}