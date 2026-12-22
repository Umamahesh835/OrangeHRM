import { Locator, Page } from "@playwright/test";

export class Common{

    readonly page:Page;

    constructor(page:Page){
        this.page = page;
    }

    static async clickElement(locator:Locator):Promise<void>{
        await locator.click();
    }
    static async mouseHover(locator:Locator):Promise<void>{
        await locator.hover();
    }
}