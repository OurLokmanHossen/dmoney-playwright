import { Page } from '@playwright/test';

export class AgentPage {

    page: Page;

    constructor(browserPage: Page) {
        this.page = browserPage;
    }

    async openCashIn() {

        await this.page.getByRole('link', {
            name: 'Cash In',
            exact: true
        }).click();

    }

    async deposit(phone: string, amount: string) {

        await this.page
            .getByLabel('Customer Phone Number')
            .fill(phone);

        await this.page
            .getByLabel('Amount (BDT)')
            .fill(amount);

        await this.page
            .getByRole('button', { name: /Cash In/i })
            .click();

    }
}