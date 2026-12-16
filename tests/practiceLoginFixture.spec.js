import { test, expect } from './fixtures.js';

test('Practice login page displays the login button', async ({ practiceLoginPage }) => {
    await expect(
        practiceLoginPage.getByRole('button', { name: /sign in/i })
    ).toBeVisible();
});
