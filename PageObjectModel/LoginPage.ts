import { Locator, Page } from "@playwright/test";
import { CredentialUser } from "../tests/3_DATA/users";


export class LogInPage {
    
    page: Page;
    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    errorMessage: Locator;
   
    constructor(page:Page) {
        this.page = page;
        this.usernameInput = page.locator("input[data-test='username']");
        this.passwordInput = page.locator("input[data-test='password']");
        this.loginButton = page.locator("input[data-test='login-button']");
        this.errorMessage = page.locator("h3[data-test='error']");
    }

    public async logIn(user : CredentialUser) {
        await this.page.goto("https://www.saucedemo.com/");
        await this.usernameInput.fill(user.username);
        await this.passwordInput.fill(user.password)
        await this.loginButton.click();
    }


}