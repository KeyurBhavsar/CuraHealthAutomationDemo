import { test, expect } from '@playwright/test';
import { LoginPage } from '../com.pages/LoginPage';
import { HomePage } from '../com.pages/HomePage';
import { ConfirmationPage } from '../com.pages/ConfirmationPage';


test.describe('@smoke Login and Appointment Feature', () => {
  let loginPage: LoginPage;
  let homePage: HomePage;
  let confirmationPage:ConfirmationPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    confirmationPage = new ConfirmationPage(page); 


    await page.setViewportSize({ width: 1920, height: 1080 });
    //make website and Domcontent fully load
    await page.goto("https://katalon-demo-cura.herokuapp.com/profile.php#login", { waitUntil: 'domcontentloaded', timeout: 60000 });
    await loginPage.login('John Doe', 'ThisIsNotAPassword');
    console.log(` 👍 User Login successfull : \n`)
  });

  test('Valid user should login successfully', async ({ page }) => {
    await expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/#appointment');
    await homePage.verifyUserOnHomePage();

    const title = await page.title();
    expect(title).toBe('CURA Healthcare Service');
  });

  test('User should fill appointment form successfully', async () => {
    await homePage.verifyUserOnHomePage();
    await homePage.printFacilityOptions();
    await homePage.selectFacility('Seoul CURA Healthcare Center');
    await homePage.checkOnReadmission();
    await homePage.selectHealthcareProgram('medicaid');
    await homePage.selectVisitDate('26/10/2026');    // Crazy Logic Behind this 
    await homePage.writeComment('I need wheelchair assistant from parking as a Handicap person')
    await homePage.bookAppointment();
    await homePage.verifyUserOnConfirmationPage();
/* ===================== Confirmation Page ===================== */
    await confirmationPage.verifyConfirmationPage();
    await confirmationPage.printallConfirmationDetails();
    
  });

});