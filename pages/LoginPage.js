import { expect } from "@playwright/test";
import { URLs, credentials } from "../test-data/credentials";

export class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailField = page.locator('input[type="email"]');
        this.passwordField = page.locator('input[type="password"]');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async assertLoaded() {
        await expect(this.page).toHaveURL(URLs.login);
        await expect(this.loginButton).toBeVisible();
    }
    
    async login(email, password, expectSuccess = false) {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.loginButton.click();

        const waitTime = expectSuccess ? 15000 : 3000;
        await this.page.waitForTimeout(waitTime);

        const currentUrl = this.page.url();
        console.log(`🔍 Current URL: ${currentUrl}`);
        
        const isOnDashboard = currentUrl.includes('dashboard');

        if (isOnDashboard) {
            console.log('✅ Login successful!');
            if (!expectSuccess) {
                throw new Error('Login succeeded but was expected to fail!');
            }
        } else {
            console.log('❌ Login failed!');
            if (expectSuccess) {
                throw new Error(`Expected dashboard but on: ${currentUrl}`);
            }
            if (currentUrl.includes('login')) {
                await this.emailField.clear();
                await this.passwordField.clear();
            }
        }
        return isOnDashboard;
    }

    async assertDashboardLoaded() {
        await expect(this.page).toHaveURL(URLs.dashboard);
        await this.page.screenshot({ path: 'screenshots/dashboard.png' });
    }
}