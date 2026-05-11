class RegisterPage {

    constructor(page) {

        this.page = page;

        this.firstName = '#firstName';
        this.lastName = '#lastName';
        this.email = '#email';
        this.password = '#password';

        this.submitButton = '#submit';
    }

    async navigate(url) {

        await this.page.goto(url);
    }

    async register(user) {

        await this.page.fill(this.firstName, user.firstName);
        await this.page.fill(this.lastName, user.lastName);
        await this.page.fill(this.email, user.email);
        await this.page.fill(this.password, user.password);

        await this.page.click(this.submitButton);
    }
}

module.exports = RegisterPage;
