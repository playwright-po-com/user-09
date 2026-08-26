import { type Locator, type Page } from '@playwright/test';
import { BaseComponent } from '../../pages/base/BaseComponent';
import { NewsCard } from './NewsCard';

/**
 * TODO (студент): список новин на `/news`.
 * Орієнтир: `ClubList` + `NewsCard`.
 *
 * Підказки з DOM:
 * - контейнер контенту: `.news-content`
 * - картки: `#newsContainer`
 */
export class NewsList extends BaseComponent {
  private readonly newsCards: Locator;

  constructor(page: Page) {
    super(page, page.locator('.news-content'));

    this.newsCards = this.root.locator('#newsContainer');
    // TODO: задати root (напр. `.news-content`), картки `#newsContainer`
    // TODO: waitForLoaded() / getFirstCard() / getCardByTitle(title)
  }

  async waitForLoaded(): Promise<void> {
    await this.newsCards.first().waitFor({ state: 'visible' });
  }

  getFirstCard(): NewsCard {
    const cardRoot = this.newsCards.first();

    return new NewsCard(this.page, cardRoot);
  }

  getCardByTitle(title: string): NewsCard {
    const cardRoot = this.newsCards.filter( { has: this.page.getByText(title, { exact: true }), });

    return new NewsCard(this.page, cardRoot);
  }

  getCardsLocator(): Locator {
    return this.newsCards;
  }
}
