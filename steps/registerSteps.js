const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');

const RegisterPage = require('../pages/RegisterPage');

require('dotenv').config();

Given('the user navigates to sign up page', async function () {

    this.registerPage = new RegisterPage(this.page);

    await this.registerPage.navigate(
        `${process.env.BASE_URL}/addUser`
    );
});

When('the user registers a new account', async function () {

    this.userData = {

        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        password: 'Test123456'
    };

    await this.registerPage.register(this.userData);
});

Then('the account should be created successfully', async function () {

    await expect(this.page).toHaveURL(/contactList/);
});