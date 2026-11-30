
import { test, expect } from "@playwright/test";
import urll from "../DDT/url.json";
import Managerlogin from "../POM/Managerlogin.ts";
import clogin from "../POM/clogin.ts";
import openacc from "../POM/openacc.ts";
import doc from "../DDT/detailfocus.json";
import loc from "../DDT/logincustomer.json";
import customerhome from "../POM/customerhome.ts";
import customeroperations from "../POM/customeroperation.ts";
import operationData from "../DDT/customeroperations.json";


test('banking operation', async ({ page }) => {

    await page.goto(urll.url);

    await page.getByText('Bank Manager Login').click();
    await page.locator('button[ng-class="btnClass1"]').click()
    let manager = new Managerlogin(page);
   for (let data of doc) {
        await manager.Finame.fill(data.fname);
        await manager.Laname.fill(data.Lname);
        await manager.poco.fill(data.pcode);
        await manager.Addcus.click();
    }
    await page.getByText('Open Account').click();
    let account = new openacc(page);
    await account.customer.selectOption({
        label: doc[0].fname + " " + doc[0].Lname
    });
    await account.currency.selectOption({ label: 'Rupee' });
    await account.process.click();
    await page.goto(urll.url);
    let customer = new clogin(page);
    await page.getByText('Customer Login').click();
    await customer.yname.selectOption({
        label: loc.yname
    })
    await customer.loginb.click();
    await expect(page.getByText('Logout')).toBeVisible();
    let ch = new customeroperations(page);
let initialBalance = Number(await ch.getBalance());

await ch.depositAmount(operationData.depositAmount);
await expect(
    page.getByText(operationData.depositMessage)
).toBeVisible();

let expectedAfterDeposit: number =
    initialBalance + Number(operationData.depositAmount);

await expect(ch.balance).toHaveText(
    expectedAfterDeposit.toString()
);

await ch.withdrawAmount(operationData.withdrawAmount);
// await expect(
//     page.getByText(operationData.withdrawMessage)
// ).toBeVisible();

let expectedAfterWithdraw: number =
    expectedAfterDeposit - Number(operationData.withdrawAmount);

await expect(ch.balance).toHaveText(
    expectedAfterWithdraw.toString()
);
})

