import { type Page, type Locator } from '@playwright/test';
import { ROUTES } from '../config/app.config';
import { SearchablePage } from './base/SearchablePage';

export class NewsDetailPage extends SearchablePage {
  private readonly pageTitle: Locator;
  private readonly date: Locator;
  private readonly content: Locator;

  constructor(page: Page) {
    super(page);

    const newsPage = page.locator('.news-page');

    this.pageTitle = newsPage.locator('#major-title');
    this.date = newsPage.locator('.content-title');
    this.content = newsPage.locator('.content-text');
  }

  async gotoNewsDetailPage(id: number | string): Promise<void> {
    await this.open(ROUTES.newsDetail(id));
  }

  getTitleLocator(): Locator {
    return this.pageTitle;
  }

  getDateLocator(): Locator {
    return this.date;
  }

  getContentLocator(): Locator {
    return this.content;
  }
}
