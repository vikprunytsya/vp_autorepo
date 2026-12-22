import { Page, Locator } from '@playwright/test';
import { UserData } from '../test-data/userData';

export class SignUpPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly selectGender: Locator;
  readonly passwordInput: Locator;
  readonly selectDay: Locator;
  readonly selectMonth: Locator;
  readonly selectYear: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly countryInput: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;
  readonly accountCreatedMessage: Locator;
  readonly continueButton: Locator;
  readonly loggedInAs: Locator;
  readonly deleteAccountLink: Locator;
  readonly accountDeletedMessage: Locator;
  readonly signupErrorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.selectGender = page.locator('#id_gender1');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.selectDay = page.locator('[data-qa="days"]');
    this.selectMonth = page.locator('[data-qa="months"]');
    this.selectYear = page.locator('[data-qa="years"]');
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.addressInput = page.locator('[data-qa="address"]');
    this.countryInput = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.accountCreatedMessage = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.loggedInAs = page.getByText('Logged in as');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
    this.accountDeletedMessage = page.locator('[data-qa="account-deleted"]');
    this.signupErrorMessage = page.getByText('Email Address already exist!');
  }

  async startSignup(name: string, email: string) {
    await this.nameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async fillAccountInfo(user: UserData) {
    await this.selectGender.check();
    await this.passwordInput.fill(user.password);
    await this.selectDay.selectOption(user.day);
    await this.selectMonth.selectOption(user.month);
    await this.selectYear.selectOption(user.year);
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.addressInput.fill(user.address);
    await this.countryInput.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobile);
    await this.createAccountButton.click();
  }
}
