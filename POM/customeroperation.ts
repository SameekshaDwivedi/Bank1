
import { Page, Locator } from "@playwright/test";

class customeroperration {

    page: Page;
    deposit: Locator;
    withdraw: Locator;
    transactions: Locator;
    amount: Locator;
    submit: Locator;
    table: Locator;
    balance :Locator

    constructor(page: Page) {

        this.page = page;

        this.deposit = page.getByText('Deposit');
        this.withdraw = page.getByText('Withdraw');
        this.transactions = page.getByText('Transactions');

        this.amount = page.getByPlaceholder('amount');
        this.submit = page.locator('button[type="submit"]');
        this.table = page.locator('table');
        this.balance = page.locator("strong.ng-binding").nth(1);


    }

    async depositAmount(value: string) {
        await this.deposit.click();
        await this.amount.fill(value);
        await this.submit.click();
    }
    async withdrawAmount(value: string) {
        await this.withdraw.click();
        await this.amount.fill(value);
        await this.submit.click();
    }

    
    async viewTransactions() {
        await this.transactions.click();
    }
   async getBalance(): Promise<number> {
        let value = await this.balance.innerText();
        return Number(value);
    }

}

export default customeroperration;
