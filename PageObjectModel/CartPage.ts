import { Locator, Page } from "@playwright/test";

export class CartPage {

    page: Page;
    checkout: Locator;
    shopping: Locator;
    removeButtons: {
        backpack: Locator,
        bikeLight: Locator,
        tshirt: Locator,
        fleece: Locator,
        onesie: Locator,
        redTshirt: Locator,
    }
    itemName: Locator;
    title: Locator;

    constructor(page:Page) {
        this.page = page;
        this.checkout = page.locator("button[data-test='checkout']");
        this.shopping = page.locator("button[data-test='continue-shopping']");
        this.removeButtons = {
            backpack: page.locator("button[data-test='remove-sauce-labs-backpack']"),
            bikeLight: page.locator("button[data-test='remove-sauce-labs-bike-light']"),
            tshirt: page.locator("button[data-test='remove-sauce-labs-bolt-t-shirt']"),
            fleece: page.locator("button[data-test='remove-sauce-labs-fleece-jacket']"),
            onesie: page.locator("button[data-test='remove-sauce-labs-onesie']"),
            redTshirt: page.locator("button[data-test='remove-test.allthethings()-t-shirt-(red)']"),
        }
        this.itemName = page.locator("div[data-test='inventory-item-name']");
        this.title = page.locator("span[data-test='title']");
    }

    public async goToCheckout () {
        await this.checkout.click();
    }

    public async removeItem (itemName: keyof typeof this.removeButtons ) {
        await this.removeButtons[itemName].click();
    }

    public async backToShopping () {
        await this.shopping.click();
    }
}