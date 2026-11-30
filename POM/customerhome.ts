import { Page, Locator } from "@playwright/test";

class customerhome {

    page: Page;
    transactions: Locator;
    deposit: Locator;
    withdraw: Locator;
    amount: Locator;
    submit: Locator;

    constructor(page: Page) {

        this.page = page;

        this.transactions = page.getByText('Transactions', { exact: true });

        this.deposit = page.getByText('Deposit', { exact: true });

        this.withdraw = page.getByText('Withdrawl', { exact: true });

        this.amount = page.getByPlaceholder('amount');

        this.submit = page.locator('button[type="submit"]');
    }
}

export default customerhome;