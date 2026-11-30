import { Page,Locator } from "@playwright/test";
class clogin{
    page:Page
    yname:Locator
    loginb:Locator
    constructor(page:Page)
    {
      this.page=page
        this.yname= page.locator('select[id="userSelect"]')
     this.loginb=page.getByText('Login')
}
}
export  default clogin
        
    