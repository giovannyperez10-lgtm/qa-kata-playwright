const { Given, When, Then } = require('@cucumber/cucumber');
const { expect, request } = require('@playwright/test');
const { faker } = require('@faker-js/faker');

require('dotenv').config();

Given('the user creates an account through API', async function () {

    this.apiContext = await request.newContext();

    this.userData = {

        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        password: 'Test123456'
    };

    const response = await this.apiContext.post(
        `${process.env.BASE_URL}/users`,
        {
            data: this.userData
        }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    this.token = body.token;
});

When('the user creates a contact through API', async function () {

    this.contactData = {

        firstName: faker.person.firstName(),
        lastName: faker.person.lastName()
    };

    const response = await this.apiContext.post(
        `${process.env.BASE_URL}/contacts`,
        {
            headers: {
                Authorization: `Bearer ${this.token}`
            },
            data: this.contactData
        }
    );

    this.contactResponse = response;

    this.contactBody = await response.json();
});

Then('the API should return the created contact', async function () {

    expect(this.contactResponse.status()).toBe(201);

    expect(this.contactBody.firstName)
        .toBe(this.contactData.firstName);
});