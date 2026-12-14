const { After, Before, Status } = require('@cucumber/cucumber');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

Before(async function () {
    const headed = process.env.HEADED === '1';
    this.browser = await chromium.launch({
        headless: !headed,
        slowMo: headed ? 350 : 0,
    });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function ({ pickle, result }) {
    if (result?.status === Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot({ fullPage: true });
        const screenshotDirectory = path.join(process.cwd(), 'test-results', 'cucumber-failures');
        const scenarioName = pickle.name.replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
        const screenshotPath = path.join(
            screenshotDirectory,
            `${scenarioName}-${Date.now()}.png`
        );

        await fs.mkdir(screenshotDirectory, { recursive: true });
        await fs.writeFile(screenshotPath, screenshot);
        await this.attach(screenshot, 'image/png');
    }

    if (this.context) {
        await this.context.close();
    }

    if (this.browser) {
        await this.browser.close();
    }
});
