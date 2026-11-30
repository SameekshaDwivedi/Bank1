import {Page,Locator} from "@playwright/test";
class Managerlogin{
 page: Page
 Finame:Locator
Laname: Locator
poco: Locator
Addcus:Locator
constructor(page:Page){
     this.page=page
        this.Finame= page.getByPlaceholder('First Name')
        this.Laname=page.getByPlaceholder('Last Name')
        this.poco=page.getByPlaceholder('Post Code')
        this.Addcus=page.locator('button[class="btn btn-default"]')
}
}
export  default Managerlogin