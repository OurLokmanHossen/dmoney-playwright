import { Page } from '@playwright/test';

export class AdminPage {

    page: Page;

    constructor(browserPage: Page) {
        this.page = browserPage;
    }

    // Open User List
    async openUserList() {
        await this.page.getByRole('link', {
            name: 'User List'
        }).click();
    }

    // Select Search by Email
    async selectSearchByEmail() {
        await this.page.getByRole('combobox').click();

        await this.page.getByRole('option', {
            name: 'Search by Email',
            exact: true
        }).click();
    }

    // Search Agent
    async searchAgent(email: string) {
        await this.page.getByRole('textbox').fill(email);

        await this.page.getByRole('button', {
            name: 'Search',
            exact: true
        }).click();
    }

    // View Agent Details
    async viewAgent(email: string) {
        await this.page.getByRole('row')
            .filter({ hasText: email })
            .getByRole('button', {
                name: 'View',
                exact: true
            }).click();
    }

    // Activate Agent
    async activateAgent() {

        await this.page.getByRole('button', {
            name: 'Edit User'
        }).click();

        await this.page.getByRole('combobox')
            .filter({ hasText: 'Pending' })
            .click();

        await this.page.getByRole('option', {
            name: 'Active',
            exact: true
        }).click();

        await this.page.getByRole('button', {
            name: 'Save Changes'
        }).click();

    }
}