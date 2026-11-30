import {Page,Locator} from "@playwright/test";
class openacc {
 page : Page
 customer:Locator
 currency:Locator
process: Locator

constructor(page:Page){
     this.page=page
        this.customer= page.locator('select[id="userSelect"]')
        this.currency=page.locator('select[id="currency"]')
        this.process=page.locator('button[type="submit"]')
}
}
export  default openacc