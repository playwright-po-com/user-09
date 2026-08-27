import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Guest auth & registration (inheritance POM → refactor to CO)', () => {
  test('Profile dropdown shows Login and Register', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.gotoHomePage();
    await homePage.openProfileMenu();

    await expect(homePage.getLoginMenuItem()).toBeVisible();
    await expect(homePage.getRegisterMenuItem()).toBeVisible();
  });

  test('Login menu item opens login modal', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginModal = homePage.getLoginModal();

    await homePage.gotoHomePage();
    await homePage.openLoginFromProfile();

    await expect(loginModal.getRootLocator()).toBeVisible();
    await expect(loginModal.getTitleLocator()).toHaveText(loginModal.TITLE);
    await expect(loginModal.getSubtitleLocator()).toHaveText(loginModal.SUBTITLE);
    await expect(loginModal.getGoogleLink()).toBeVisible();
    await expect(loginModal.getFacebookLink()).toBeVisible();
    await expect(loginModal.getEmailInput()).toBeVisible();
    await expect(loginModal.getPasswordInput()).toBeVisible();
    await expect(loginModal.getSubmitButton()).toBeVisible();
    await expect(loginModal.getForgotPasswordLink()).toBeVisible();
  });

  test('Register menu item opens registration modal', async ({ page }) => {
    const homePage = new HomePage(page);
    const registrationModal = homePage.getRegistrationModal();

    await homePage.gotoHomePage();
    await homePage.openRegistrationFromProfile();

    await expect(registrationModal.getRootLocator()).toBeVisible();
    await expect(registrationModal.getTitleLocator()).toHaveText(registrationModal.TITLE);
    await expect(registrationModal.getSubtitleLocator()).toHaveText(registrationModal.SUBTITLE);
    await expect(registrationModal.getVisitorRoleOption()).toBeVisible();
    await expect(registrationModal.getManagerRoleOption()).toBeVisible();
    await expect(registrationModal.getLastNameInput()).toBeVisible();
    await expect(registrationModal.getFirstNameInput()).toBeVisible();
    await expect(registrationModal.getPhoneInput()).toBeVisible();
    await expect(registrationModal.getEmailInput()).toBeVisible();
    await expect(registrationModal.getPasswordInput()).toBeVisible();
    await expect(registrationModal.getConfirmPasswordInput()).toBeVisible();
    await expect(registrationModal.getSubmitButton()).toBeDisabled();
  });

  test('Add club button opens login modal for guest', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginModal = homePage.getLoginModal();

    await homePage.gotoHomePage();
    await homePage.openLoginFromAddClub();

    await expect(loginModal.getRootLocator()).toBeVisible();
    await expect(loginModal.getTitleLocator()).toHaveText(loginModal.TITLE);
  });

  test('Login modal shows validation errors on empty submit', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginModal = homePage.getLoginModal();

    await homePage.gotoHomePage();
    await homePage.openLoginFromProfile();
    await loginModal.submit();

    await expect(loginModal.getValidationErrors()).toHaveText([
      'Please enter Емейл',
      'Please enter Пароль',
    ]);
  });

  test('Home page has Add club button and navigates to clubs via menu', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.gotoHomePage();
    await expect(homePage.getAddClubButton()).toBeVisible();

    await homePage.navigateViaTopMenu('Гуртки');
    await expect(page.getByRole('heading', { level: 2 })).toContainText('Гуртки в місті');
  });
});
