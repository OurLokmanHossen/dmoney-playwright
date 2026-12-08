import { Page, expect } from '@playwright/test';
import { getResetLink } from '../utils/GmailOTP';

export class ResetPasswordPage {

    page: Page;

    constructor(browserPage: Page) {
        this.page = browserPage;
    }

    async requestReset(email: string) {

        await this.page.goto(
            'https://dmoneyportal.roadtocareer.net/forgot-password'
        );

        await this.page.getByLabel(
            'Email or Phone Number'
        ).fill(email);

        const requestedAt = Date.now();

        await this.page.getByRole('button', {
            name: /Send Reset Link/i
        }).click();

        await expect(
            this.page.getByText(
                /A password reset link has been sent/
            )
        ).toBeVisible();

        const resetLink = await getResetLink(
            email, requestedAt
        );

        await this.page.goto(resetLink);
    }

    async resetPassword(newPassword: string) {

        await this.page.getByLabel(
            /^New Password/
        ).fill(newPassword);

        await this.page.getByLabel(
            /Confirm New Password/
        ).fill(newPassword);

        await this.page.getByRole('button', {
            name: /Reset Password/i
        }).click();
    }
}