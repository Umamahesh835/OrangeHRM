import { Locator, Page } from "@playwright/test";
import { Common } from "../Utils/Common";

export class LoginPage{
    readonly page:Page;
    readonly Username:Locator;
    readonly Password:Locator;
    readonly LoginButton:Locator;
    readonly WelcomeMsg:Locator;

    constructor(page:Page){

        this.page = page;
        this.Username = page.locator("[name='txtUserName']");
        this.Password = page.locator("[name='txtPassword']");
        this.LoginButton = page.getByRole("button", {name: "Login"});
        this.WelcomeMsg = page.getByText("Welcome Maheshreddy",{exact:true});

    }

    async loginCredentials(username:string,password:string):Promise<void>{

        await this.Username.fill(username);
        await this.Password.fill(password);
        await Common.clickElement(this.LoginButton);
        

    }

    async getWelcomeMessage():Promise<string|null>{
        return await this.WelcomeMsg.textContent();
    }
    
}