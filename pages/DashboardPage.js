import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { credentials } from '../test-data/credentials';


//  Instructions 
export class DashboardPage {
    constructor(page) {  // Constructor is a recipe for making things
        this.page = page;

        // Get Locators - FIND things here       
        // Locate the "Overview" heading on Dashboard 
        // Try multiple locator strategies
        this.heroText = page.locator('h1, h2, h3').filter({ hasText: /Overview/i });
        // OR this.heroText = page.getByText(/Overview/i);     
        
        // Locate the "Account" link on Dashboard page 
        this.accountLink = page.getByRole('link', { name: 'Account' });

        // Locate search bar
        this.searchBar = page.getByPlaceholder(/Search/i);

        // Locate the Balance text 
        this.balanceText = page.locator('small.text-gray-400:has-text("Account balance")'); // the dot(.) means class
        console.log('✅ Dashboard Page is ready!');
    
        // Locate the account page heading
        this.accountPageHeading = page.locator('h1.text-3xl', { hasText: 'Accounts' });

        // Locate account number element
        this.accountNumberElement = page.locator('p:has-text("TEST-")');

        // Store for copied account number
        this.copiedAccountNumber = null;
        console.log('✅ DashboardPage is ready!');
        } //constructor ends here


      // Verify that the Dashboard page has loaded successfully - Async is to Do things
      async assertDashboardLoaded() {
        // wait for page to load first!
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);

            //wait for the dashboard elements to be visible 
            await expect(this.heroText).toBeVisible( {timeout: 10000});
            await expect(this.accountLink).toBeVisible();
            await expect(this.searchBar).toBeVisible();
            await expect(this.balanceText).toBeVisible();
            console.log('✅ Dashboard loaded successfully!');
      }

    // Click Account in Sidebar
    async clickAccountInSidebar(){
    await this.accountLink.click();
    await expect(this.accountPageHeading).toBeVisible();
    console.log('Clicked Account in sidebar');
    } 

    // Copy Account Number
    async copyAccountNumber() {
    // Wait for account number to be visible
    await expect (this.accountNumberElement).toBeVisible();
    

    // Get the account number using innerText()
    const accountNumber = await this.accountNumberElement.innerText();
    console.log (`🧾Account number copied: ${accountNumber}`);

    //Store account number for later use in search
    this.copiedAccountNumber = accountNumber.trim();
    return this.copiedAccountNumber;
}

    // Go back to Dashboard
    async goBackToDashboard() {
    // Click dashboard link or browser back
    await this.page.getByRole('link', { name: /Dashboard|Overview/i }).click();
    await this.assertDashboardLoaded();
    console.log('🔙 Returned to Dashboard');
    }

    // Search for Account Number
    async searchForAccountNumber() {
        if (!this.copiedAccountNumber) {
            throw new Error('No account number copied. Run copyAccountNumber() first!');
        }
          // if you locate the account number use it
        await this.searchBar.fill(this.copiedAccountNumber);
        await this.searchBar.press('Enter');
        console.log(`🔍 Searching for: ${this.copiedAccountNumber}`);
        
        // add verification that search worked
        await this.page.waitForTimeout(1000);  // wait for search results
    }
        // Take Screenshot
         async takeScreenshot(filename = 'dashboard') {
        const path = `screenshots/${filename}-${Date.now()}.png`;
        await this.page.screenshot({ path, fullPage: true });
        console.log(`📷 Screenshot saved: ${path}`);
        return path;
    }
}
