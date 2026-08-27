import { test, expect } from '@playwright/test';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';

test.describe('News (raw locators — rewrite to POM + CO)', () => {
  test('News page shows title and first article', async ({ page }) => {
    const newsPage = new NewsPage(page);
    const firstCard = newsPage.getNewsList().getFirstCard();

    await newsPage.gotoNewsPage();
    await newsPage.waitForNewsLoaded();
    await expect(newsPage.getPageTitleLocator()).toBeVisible();
    await expect(firstCard.getTitleLocator()).toHaveText(
      'Зимові канікули з користю: гуртки, що працюють у грудні-січні',
    );
    await expect(firstCard.getDateLocator()).toHaveText('15.12.2025');
  });

  test('Open news details from list card', async ({ page }) => {
    const newsPage = new NewsPage(page);
    const newsDetailPage = new NewsDetailPage(page);
    const firstCard = newsPage.getNewsList().getFirstCard();

    await newsPage.gotoNewsPage();
    await newsPage.waitForNewsLoaded();
    await firstCard.openDetails();

    await expect(page).toHaveURL(/\/news\/8\/?$/);
    await expect(newsDetailPage.getTitleLocator()).toHaveText(
      'Зимові канікули з користю: гуртки, що працюють у грудні-січні',
    );
    await expect(newsDetailPage.getContentLocator()).toContainText('Зимові канікули');
  });

  test('Pagination changes news list', async ({ page }) => {
    const newsPage = new NewsPage(page);
    const firstCard = newsPage.getNewsList().getFirstCard();

    await newsPage.gotoNewsPage();
    await newsPage.waitForNewsLoaded();

    await expect(firstCard.getTitleLocator()).toHaveText(
      'Зимові канікули з користю: гуртки, що працюють у грудні-січні',
    );

    await page.locator('.ant-pagination-item-2').click();

    await expect(firstCard.getTitleLocator()).toHaveText(
      'Марафон «Навчай українською»: освіта без кордонів',
    );
  });
});
