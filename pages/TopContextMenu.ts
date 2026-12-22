import { Locator, Page } from "@playwright/test";
import { Common } from "../Utils/Common";

export class TopContextMenu{
    readonly page :Page;
    readonly Admin:Locator;
    readonly PIM:Locator;
    readonly Leave:Locator;
    readonly Time:Locator;
    readonly Benefits:Locator;
    readonly Recruitment:Locator;
    readonly Reports:Locator;
    readonly BugTracker:Locator;
    readonly Help:Locator;
    
    constructor(page:Page){
        this.page = page;
        this.Admin = page.locator("#admin");
        this.PIM = page.locator("#pim");
        this.Leave = page.locator("#leave");
        this.Time = page.locator("#time");
        this.Benefits = page.locator("#benefits");
        this.Recruitment = page.locator("#recruit");
        this.Reports = page.locator("#report");
        this.BugTracker = page.locator("#bug");
        this.Help = page.locator("#help");


    }

    async adminMouseHover():Promise<void>{
        await Common.mouseHover(this.Admin);
    }
    async pimMouseHover():Promise<void>{
        await Common.mouseHover(this.PIM);
    }

    async leaveMouseHover():Promise<void>{
        await Common.mouseHover(this.Leave);
    }

    async timeMouseHover():Promise<void>{
        await Common.mouseHover(this.Time);
    }

    async benefitsMouseHover():Promise<void>{
        await Common.mouseHover(this.Benefits);
    }

    async recruitmentMouseHover():Promise<void>{
        await Common.mouseHover(this.Recruitment);
    }

    async reportsMouseHover():Promise<void>{
        await Common.mouseHover(this.Reports);
    }

    async bugTrackerMouseHover():Promise<void>{
        await Common.mouseHover(this.BugTracker);
    }

    async helpMouseHover():Promise<void>{
        await Common.mouseHover(this.Help);
    }
    
}