import { test, expect } from '@playwright/test';
import { LogInPage } from '../../PageObjectModel/LoginPage.ts'
import { ProductPage} from '../../PageObjectModel/ProductPage.ts'
import { CartPage} from '../../PageObjectModel/CartPage.ts'
import { InformationPage} from '../../PageObjectModel/InformationPage.ts'
import { OverviewPage} from '../../PageObjectModel/OverviewPage.ts'

import { standardUser, lockedOutUser } from '../3_DATA/users.ts';

test.describe("Sauce Demo", () => {
    
    test.beforeEach(async ({page}) => {
        page.on('dialog', async dialog => {
            await dialog.accept();
            });
        const login = new LogInPage(page)
        await login.logIn(standardUser)  
    
});

    test("should display an error when checkout information is incomplete", async ({page}) => {

        // User already Logged in

        const productPage = new ProductPage(page)
        await productPage.addItem("bikeLight");
        await productPage.goToCart();
        const cart = new CartPage(page);
        cart.goToCheckout();
        const information = new InformationPage(page);
        await information.continueToOverview();
        await expect(information.errorMessage).toHaveText("Error: First Name is required")
        await information.fillFields("Nicolas", "", "");
        await information.continueToOverview();
        await expect(information.errorMessage).toHaveText("Error: Last Name is required")
        await information.fillFields("Nicolas", "Aici", "");
        await information.continueToOverview();
        await expect(information.errorMessage).toHaveText("Error: Postal Code is required")


});
    
    test("should sort products by price (low to high)", async ({page}) => {

        // User already Logged in

        const product = new ProductPage(page)
        await product.sortButton.selectOption("lohi");
        const allPriceText = await product.price.allTextContents();
        const allPrice = allPriceText.map(i => parseFloat(i.replace("$", ""))) 
        const allPriceSorted = [...allPrice].sort((a, b) => a - b)
        await expect(allPrice).toEqual(allPriceSorted)
    })

    

    test("should remove an item from the cart", async ({page}) => {
        
        // User already Logged in

        const productPage = new ProductPage(page);
        await productPage.addItem("bikeLight");
        await productPage.goToCart();
        const cartPage = new CartPage(page);
        await cartPage.removeItem("bikeLight");
        await expect(cartPage.itemName).not.toBeVisible();
    })

    
    test("should complete checkout with multiple items and validate total price", async ({ page }) => {

        //User already logged in

        const product = new ProductPage(page);
        await expect(product.appLogo).toBeVisible();

        
        //Add all items to cart

        
        await product.addAllItems();
        const allPriceText = await product.price.allTextContents();
        const allPrice = allPriceText.map(i => parseFloat(i.replace("$", ""))) // Using .map() to apply a transformation function to every element in the array
        const allPriceAddition = allPrice.reduce((acc, i) => acc + i, 0) // acc: accumulator ( variable which stores results at each iteration), i: index, 0: initial value
        await expect (product.countCartButton).toContainText("6")
        await product.goToCart();
        const cart = new CartPage(page);
        await expect(cart.title).toHaveText("Your Cart"); 
        
    
        //Valid the cart

        
        cart.goToCheckout();
        const information = new InformationPage(page);
        await expect(information.title).toHaveText("Checkout: Your Information")

        //Valid checkout

        
        await information.fillFields("Nicolas", "Aici", "95000");
        await information.continueToOverview();
        const overview = new OverviewPage(page);
        await expect(overview.title).toHaveText("Checkout: Overview");

        //Valid Payment

        
        const totalPriceText = (await overview.priceTotal.textContent())!;
        const totalPrice = await parseFloat(totalPriceText.replace("Item total: $", ""));
        await expect(allPriceAddition).toEqual(totalPrice);
        overview.proceedToPayment();
        await expect(overview.confirmationMessage).toHaveText("Thank you for your order!");
    });
});


test.describe("Sauce Demo authentication - edge cases", () => {

    test("login with a locked user", async ({page}) => {

        const login = new LogInPage(page);  
        await login.logIn(lockedOutUser);
        await expect(login.errorMessage).toHaveText("Epic sadface: Sorry, this user has been locked out.");
    });
});