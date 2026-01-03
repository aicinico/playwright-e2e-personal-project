import { Locator, Page } from "@playwright/test";

export class ProductPage {

    page: Page;
    item : Locator;
    items : {
        backpack: Locator;
        bikeLight: Locator;
        tshirt: Locator;
        fleece: Locator;
        onesie: Locator;
        redTshirt: Locator;
    }
    price: Locator;
    cartButton : Locator;
    countCartButton : Locator;
    sortButton : Locator;
    itemName : Locator;
    appLogo : Locator;

    constructor(page:Page) {
        this.page = page;
        this.item = page.locator('button:has-text("Add to cart")');
        this.items = {
                backpack: page.locator('[data-test="add-to-cart-sauce-labs-backpack"]'),
                bikeLight: page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]'),
                tshirt: page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]'),
                fleece: page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]'),
                onesie: page.locator('[data-test="add-to-cart-sauce-labs-onesie"]'),
                redTshirt: page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]'),
        } as const;
        this.price = page.locator('div[data-test="inventory-item-price"]');
        this.cartButton = page.locator("a[data-test='shopping-cart-link']");
        this.countCartButton = page.locator("span[data-test='shopping-cart-badge']");
        this.sortButton = page.locator("select[data-test='product-sort-container']");
        this.itemName = page.locator("div[data-test='inventory-item-name']");
        this.appLogo = page.locator(".app_logo");
    }

    public async addItem(itemName: keyof typeof this.items) {
        await this.items[itemName].click();
    }

    public async addAllItems() {
    const count = await this.item.count();
    for (let i = 0; i < count; i++) {
        await this.item.first().click(); // We avoid using the this.item.nth(i) method here because clicking the 'Add to cart' button causes it to disappear and be replaced by a 'Remove' button. This dynamically shifts the index positions, making nth(i) unreliable.
    }
    }

    public async goToCart() {
        await this.cartButton.click();
    }
}