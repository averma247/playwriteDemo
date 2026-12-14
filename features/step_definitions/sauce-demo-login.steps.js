const { Given, Then, When } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I open the SauceDemo login page', async function () {
    await this.page.goto('https://www.saucedemo.com/');
});

When('I log in with username {string} and password {string}', async function (username, password) {
    await this.page.getByRole('textbox', { name: 'Username' }).fill(username);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
});

Then('I should reach the inventory page and see {string}', async function (heading) {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.page.getByText(heading, { exact: true })).toBeVisible();
});

Then('I should see the login error {string}', async function (message) {
    await expect(this.page.getByRole('alert')).toContainText(message);
});
