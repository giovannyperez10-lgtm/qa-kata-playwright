const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');

const RegisterPage = require('../pages/RegisterPage');
const ContactPage = require('../pages/ContactPage');

require('dotenv').config();

Given('the user creates a new account', async function () {

    this.registerPage = new RegisterPage(this.page);

    await this.registerPage.navigate(
        `${process.env.BASE_URL}/addUser`
    );

    this.userData = {

        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        password: 'Test123456'
    };

    await this.registerPage.register(this.userData);
});

When('the user creates a new contact', async function () {

    this.contactPage = new ContactPage(this.page);

    this.contactData = {

        firstName: faker.person.firstName(),
        lastName: faker.person.lastName()
    };

    await this.contactPage.clickAddContact();

    await this.contactPage.createContact(this.contactData);
});

Then('the contact should be displayed in the contact list', async function () {

   const contactRow = this.page.locator('.contactTableBodyRow');

await expect(contactRow.first())
    .toBeVisible({
        timeout: 10000
    });

await expect(contactRow.first())
    .toContainText(this.contactData.firstName);
});

When('the user edits the contact', async function () {

    this.updatedName = faker.person.firstName();

    await this.contactPage.openContact();

    await this.contactPage.editContact(this.updatedName);
});

Then('the edited contact should be displayed', async function () {

    const firstNameField = this.page.locator('#firstName');

    await expect(firstNameField).toHaveValue(this.updatedName, {
        timeout: 10000
    });
});

When('the user deletes the contact', async function () {

    await this.contactPage.deleteContact();
});

Then('the contact should no longer exist', async function () {

    await expect(this.page.locator('.contactTable'))
        .not.toContainText(this.contactData.firstName);
});