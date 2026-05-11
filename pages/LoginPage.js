class LoginPage {

    constructor(page) {
        this.page = page;

        this.emailInput = '#email';
        this.passwordInput = '#password';
        this.submitButton = '#submit';
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async login(email, password) {
        await this.page.fill(this.emailInput, email);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.submitButton);
    }
}

module.exports = LoginPage;
