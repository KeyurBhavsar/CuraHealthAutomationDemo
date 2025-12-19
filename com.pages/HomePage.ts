import { Page, Locator, expect } from '@playwright/test';

export class HomePage {

    readonly page: Page;
    readonly facilityDropdown: Locator;
    readonly readmissionCheckbox: Locator;
    readonly radioMedicare: Locator;
    readonly radioMedicaid: Locator;
    readonly radioNone: Locator;
    readonly visitDateInput: Locator;
    readonly commentBox: Locator;
    readonly appointmentHeading: Locator;
    readonly gotoHomePage: Locator;


    constructor(page: Page) {
        this.page = page;
        this.facilityDropdown = page.locator('#combo_facility');
        this.readmissionCheckbox = page.locator('#chk_hospotal_readmission');
        this.programoptions = page.locator('.col-sm-4 .radio-inline');
        this.calendarPopup = page.locator('.datepicker-dropdown');
        this.radioMedicare = page.locator('#radio_program_medicare');
        this.radioMedicaid = page.locator('#radio_program_medicaid');
        this.radioNone = page.locator('#radio_program_none');
        this.visitDateInput = page.getByPlaceholder('dd/mm/yyyy');
        this.commentBox = page.getByPlaceholder('Comment');
        this.bookappointmentBtn = page.getByRole('button', { name: 'Book Appointment' });
        this.appointmentHeading = page.getByRole('heading', { name: 'Make Appointment' });
        this.gotohomepage = page.getByRole('link', { name: 'Go to Homepage' });

    }

    async verifyUserOnHomePage() {
        await expect(this.appointmentHeading).toBeVisible();
    }

    async printFacilityOptions() {
        await expect(this.facilityDropdown).toBeVisible();  //Verify

        const options = this.facilityDropdown.locator('option');
        const count = await options.count();
        expect(count).toBeGreaterThan(0);

        console.log(`>  Total Facilities Available: ${count} \n`);
        for (let i = 0; i < count; i++) {
            const text = await options.nth(i).innerText();
            console.log(`🐣 ${i + 1}. ${text.trim()}`);
        }

    }

    async selectFacility(optionText: string) {
        await this.facilityDropdown.selectOption({ label: optionText });
        console.log("\n >>>  User Selected_Facility : " + optionText);

    }

    async checkOnReadmission() {
        await this.readmissionCheckbox.check();
        const isChecked = await this.readmissionCheckbox.isChecked();

        if (isChecked) {
            console.log('\n👍  User applied for Re-Admission');
        } else {
            console.log('\n ❌ User did not apply for Re-Admission');
        }
    }

    async selectHealthcareProgram(program: string) {
        await expect(this.radioMedicaid).toBeVisible();
        const count = await this.programoptions.count();
        expect(count).toBeGreaterThan(0);

        console.log(`> Total Healthcare Programs Available: ${count}`);
        for (let i = 0; i < count; i++) {
            const text = await this.programoptions.nth(i).innerText();
            console.log(`🐣 ${i + 1}. ${text.trim()}`);
        }

        // Check the correct radio button
        if (program.toLowerCase() === 'medicare') await this.radioMedicare.check();
        else if (program.toLowerCase() === 'medicaid') await this.radioMedicaid.check();
        else if (program.toLowerCase() === 'none') await this.radioNone.check();
        else console.log('❌ Invalid Healthcare Program');

        console.log(`-->   User Selected Program: ${program}`);
    }

/*
    async selectVisitDate(visitDate: string) {

        await expect(this.visitDateInput).toBeVisible();
        await this.visitDateInput.fill(visitDate);
        await this.page.waitForTimeout(8000);
        // Click on 31st date
        await this.page.locator('.datepicker-days td.day', {
            hasText: '31'
        }).click();

        // ✅ Final & MOST IMPORTANT check
        await expect(this.visitDateInput).toHaveValue(visitDate);
        console.log(`📅 User Selected Visit Date: ${visitDate}`);


    }
*/async selectVisitDate(visitDate: string) {
    await expect(this.visitDateInput).toBeVisible();

    // Type the date slowly (simulate human typing)
    await this.visitDateInput.type(visitDate, { delay: 200 }); // 200ms per character

    // Optional small pause to let calendar UI update
    await this.page.waitForTimeout(1000);

    await expect(this.visitDateInput).toHaveValue(visitDate);
    console.log(`📅 User Selected Visit Date: ${visitDate}`);
}
/* //extra if Above still not works, then Can click on calender date as well though this  
    // Extract day from the date string
    const [day] = visitDate.split('/');

    // Click on the correct day dynamically
    const dayLocator = this.page.locator('.datepicker-days td.day:not(.old):not(.new)', { hasText: day });
    await dayLocator.waitFor({ state: 'visible' });
    await dayLocator.click();
*/
    // ✅ Verify input value

    async writeComment(comment: string) {
        await this.commentBox.fill(comment);
        console.log(`\n >>>  User Selected_Facility :   ${comment}`);
    }

    async bookAppointment() {
        await this.bookappointmentBtn.click();
        console.log("User Booked an Appointment");
    }

    async verifyUserOnConfirmationPage() {

        // await expect(this.page).toHaveURL('https://katalon-demo-cura.herokuapp.com/appointment');
        await expect(this.gotohomepage).toBeVisible();
        await this.page.waitForTimeout(5000);

        console.log("Valid User Booked apppointment successfully.\n");
        console.log("User On Confirmation Page ")
    }


}