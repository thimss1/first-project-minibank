import { expect } from '@playwright/test';
import { URLs, URLS } from '../test-data/credentials';

export class LandingPage {
    
constructor(page) {
this.page = page;

// define locators
this.heroText = page.getByRole('heading', {name: /Manage Your Finances Seamlessly/i});
this.loginLink = page.getByRole('link', { name: 'Login'});
this.heroGetStarted = page.getByRole('button', { name: 'Get Started' });
this.bottomGetStarted = page.getByRole('button', {name: 'Get started', exact: true });
}
async goto(){
    await this.page.goto(URLs.landing);

}
// assertions
async assertLandingLoaded() {
    await expect(this.page).toHaveURL(URLs.landing);
    await expect(this.heroText).toBeVisible();
    await expect(this.loginLink).toBeVisible();
}

async clickLogin() {
    await this.loginLink.click();
}

async clickHeroGetStarted() {
    await this.heroGetStarted.first().click();  //first click on Get Started button
}

async clickBottomGetStarted() {
    await this.bottomGetStarted.first().click();
}

async goBackToLanding() {
    await expect(this.page).toHaveURL(URLs.login);
    await this.page.goBack();
    await expect(this.page).toHaveURL(URLs.landing);

}
}



