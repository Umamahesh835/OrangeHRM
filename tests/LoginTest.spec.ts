
import {expect, test} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { Dashboard } from "../pages/Dashboard";

test("Login", async({page})=>{

    const loginpage = new LoginPage(page);
    const dashBoard = new Dashboard(page);

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await loginpage.loginCredentials("Maheshreddy","Maheshpw@123");
    let Welcometext:string|null =  await dashBoard.getWelcomeMessage();
    expect(Welcometext).toContain("Welcome Maheshreddy");
    await dashBoard.clickLogout();
    
    
    

})