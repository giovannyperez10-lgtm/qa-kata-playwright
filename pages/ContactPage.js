class ContactPage {

    constructor(page) {

        this.page = page;

        this.addContactButton = '#add-contact';

        this.firstName = '#firstName';
        this.lastName = '#lastName';

        this.submitButton = '#submit';

        this.contactTable = '.contactTable';
    }

    async clickAddContact() {

        await this.page.click(this.addContactButton);
    }

    async createContact(contact) {

        await this.page.fill(this.firstName, contact.firstName);

        await this.page.fill(this.lastName, contact.lastName);

        await this.page.click(this.submitButton);
    }

    async openContact() {

        await this.page.locator('.contactTableBodyRow')
            .first()
            .click();
    }

    async editContact(newFirstName) {

        await this.page.waitForSelector('#edit-contact', {
            timeout: 10000
        });

        await this.page.click('#edit-contact');

        await this.page.waitForSelector('#firstName', {
            timeout: 10000
        });

        await this.page.fill('#firstName', newFirstName);

        await this.page.click('#submit');
    }

    async deleteContact() {

    await this.page.locator('.contactTableBodyRow')
        .first()
        .click();

    await this.page.waitForSelector('#delete', {
        timeout: 10000
    });

    this.page.on('dialog', async dialog => {
        await dialog.accept();
    });

    await this.page.click('#delete');
}

    vz
}

module.exports = ContactPage;