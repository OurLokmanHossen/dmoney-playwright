import { Page } from '@playwright/test';

export class RegistrationPage {

    page: Page;

    constructor(browserPage: Page) {
        this.page = browserPage;
    }

    async openSignUp() {

        await this.page.goto('https://dmoneyportal.roadtocareer.net');

        await this.page.getByRole('banner')
            .getByRole('link', { name: 'Sign Up', exact: true })
            .click();

    }

    async register(
        name: string,
        email: string,
        password: string,
        phone: string,
        nid: string
    ) {

        await this.page.getByLabel('Full Name').fill(name);

        await this.page.getByLabel('Email Address').fill(email);

        await this.page.getByLabel('Password').fill(password);

        await this.page.getByLabel('Phone Number').fill(phone);

        await this.page.getByLabel('National ID (NID)').fill(nid);

        await this.page.getByRole('combobox').click();
        console.log('Dropdown opened');

        await this.page.getByRole('option', { name: /Agent/i }).click();
        console.log('Agent selected');

        await this.page.getByRole('button', { name: 'Create Account' }).click();
        console.log('Create Account clicked');



    }
}