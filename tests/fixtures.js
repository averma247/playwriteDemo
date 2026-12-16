const { test: base, expect } = require('@playwright/test');

const test = base.extend({
    sauceDemoPage: async ({ page }, use) => {
        await page.goto('https://www.saucedemo.com/');
        await use(page);
    },
    practiceLoginPage: async ({ page }, use) => {
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        await use(page);
    },
});

module.exports = { test, expect };
