
import {expect, test} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { TopContextMenu } from "../pages/TopContextMenu";
import { Common } from "../Utils/Common";

test("Login", async({page})=>{

    const loginpage = new LoginPage(page);
    const topContextMenu = new TopContextMenu(page);


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await loginpage.loginCredentials("Maheshreddy","Maheshpw@123");
    let Welcomemessagetext:string|null  = await loginpage.getWelcomeMessage();
    expect(Welcomemessagetext).toContain("Welcome Maheshreddy");

    await topContextMenu.adminMouseHover();
    
    await page.close();

})