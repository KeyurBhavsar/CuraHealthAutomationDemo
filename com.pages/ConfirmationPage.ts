import { Page, Locator, expect } from '@playwright/test';


const COLORS = {
    
    yellow: '\x1b[33m',
    green: '\x1b[32m',
    reset: '\x1b[0m',

};
export class ConfirmationPage {

    readonly page: Page;
    readonly headerLocator: Locator;
    readonly messageLocator: Locator;
    readonly bookingSection: Locator;
    readonly labels: Locator;
    readonly values: Locator;



    constructor(page: Page) {
        this.page = page;

        // Header & message
        this.headerLocator = page.locator('div.col-xs-12.text-center > h2');
        this.messageLocator = page.locator('div.col-xs-12.text-center > p.lead');

        // Booking section
        this.bookingSection = page.locator('section#summary');

        // Scoped locators
        this.labels = this.bookingSection.locator('label[for]');
        this.values = this.bookingSection.locator('p[id]');
    }

    async verifyConfirmationPage() {
        await expect(this.headerLocator).toHaveText('Appointment Confirmation');
        await expect(this.messageLocator).toContainText(
            'Please be informed that your appointment has been booked'
        );
    }
    async printallConfirmationDetails() {

       
        // Verify Swag Labs header is visible
        const headerLabel = await this.headerLocator.innerText();  // innertext()
        console.log("HeaderLabel :"+headerLabel);

        const messageLabel =await this.messageLocator.innerText();
        console.log("messageLabel :"+messageLabel);
        /* // Print header and message
        console.log('\n' + await this.headerLocator.innerText());
        console.log(await this.messageLocator.innerText() + '\n');
        */
        
        const labelCount = await this.labels.count();
        const valueCount = await this.values.count();
        
        // Safety check (good practice)
        const count = Math.min(labelCount, valueCount);

        console.log('\n');

        for(let i=0;i<count;i++)
        {
            const labeltext = (await this.labels.nth(i).innerText()).trim();
            const valuetext = (await this.values.nth(i).innerText()).trim();
            
          // Print label in yellow and value in green
    console.log(`${COLORS.yellow}${labeltext.padEnd(35)} : ${COLORS.green}${valuetext}${COLORS.reset}`);

        }
        console.log('\n');
        
        console.log('✅ User successfully navigated to Confirmation Page and Test Done'+'\n ----------Cheers-----------');
    }



}