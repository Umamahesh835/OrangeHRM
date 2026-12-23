import { Location, Locator, Page } from "@playwright/test";

export class Dashboard{
    readonly page:Page;
    readonly WelcomeMsg:Locator;
    readonly ChangePassword:Locator;
    readonly Logout:Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.WelcomeMsg = page.locator("xpath=//body//div[3]/ul/li[1]");
        this.ChangePassword = page.getByRole('link', {name: "Change Password"});
        this.Logout = page.getByRole("link", {name: "Logout"});


    }

    async getWelcomeMessage():Promise<string|null>{
        return await this.WelcomeMsg.textContent();
    }
    async clickChangePassword():Promise<void>{
        await this.ChangePassword.click();
    }
    async clickLogout():Promise<void>{
        await this.Logout.click();
    }
}