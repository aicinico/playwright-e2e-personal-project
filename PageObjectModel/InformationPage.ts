import { Locator, Page } from "@playwright/test";

export class InformationPage {

    page: Page;
    firstname: Locator;
    lastname: Locator;
    zip: Locator;
    continue: Locator;
    cancel: Locator;
    title: Locator;
    errorMessage: Locator;

    constructor(page:Page) {
        this.page = page;
        this.firstname = page.locator("input[data-test='firstName']");
        this.lastname = page.locator("input[data-test='lastName']");
        this.zip = page.locator("input[data-test='postalCode']");
        this.continue = page.locator("input[data-test='continue']");
        this.cancel = page.locator("input[data-test='cancel']");
        this.title = page.locator("span[data-test='title']");
        this.errorMessage = page.locator("h3[data-test='error']")
    }

    public async fillFields (firstname: string, lastname: string, zip: string) {
        await this.firstname.fill(firstname);
        await this.lastname.fill(lastname);
        await this.zip.fill(zip);
    }

    public async continueToOverview () {
        await this.continue.click();    
    }
}