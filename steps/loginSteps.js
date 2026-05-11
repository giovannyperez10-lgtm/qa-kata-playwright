
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

require('dotenv').config();

Given('the user navigates to login page', async function () {

    this.loginPage = new LoginPage(this.page);

    await this.loginPage.navigate(process.env.BASE_URL);
});

When('the user logs in with valid credentials', async function () {

    const email = 'test@test.com';
    const password = '123456789';

    await this.loginPage.login(email, password);
});

Then('the contact list page should be displayed', async function () {

    await expect(this.page).toHaveURL(/contactList/);
});