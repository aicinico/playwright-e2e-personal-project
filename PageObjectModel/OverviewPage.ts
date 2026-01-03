import { Locator, Page } from "@playwright/test";

export class OverviewPage {

    page: Page;
    finish: Locator;
    priceTotal: Locator;
    title: Locator;
    confirmationMessage: Locator;

    constructor(page:Page) {
        this.page = page;
        this.finish = page.locator("button[data-test='finish']")
        this.priceTotal = page.locator("div[data-test='subtotal-label']")
        this.title = page.locator("span[data-test='title']")
        this.confirmationMessage = page.locator("h2[data-test='complete-header']")
    }

    public async proceedToPayment () {
        await this.finish.click();
    }
}