import { type Page, type Locator } from '@playwright/test';
import { NewsList } from '../components/news/NewsList';
import { ROUTES } from '../config/app.config';
import { PaginatedListPage } from './base/PaginatedListPage';

export class NewsPage extends PaginatedListPage {
  private readonly newsList: NewsList;
  private readonly pageTitle: Locator;

  constructor(page: Page) {
    super(page);
    // TODO: newsList = new NewsList(page), pageTitle, ...
    this.newsList = new NewsList(page);
    this.pageTitle = page.getByRole('heading', { name: 'Новини', exact: true });
  }

  async gotoNewsPage(): Promise<void> {
    await this.open(ROUTES.news);
  }

  async waitForNewsLoaded(): Promise<void> {
    await this.newsList.waitForLoaded();
  }

  getNewsList(): NewsList {
    return this.newsList;
  }

  getPageTitleLocator(): Locator {
    return this.pageTitle;
  }
}
