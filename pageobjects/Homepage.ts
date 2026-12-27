import { Page, Locator } from '@playwright/test'

export class Homepage {
    private page: Page
    private Registerlink: Locator

    constructor(page: Page) {
        this.page = page
        this.Registerlink = page.getByRole('link', { name: 'Register' })
    }

    async goto(): Promise<void> {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm')
    }

    async click(): Promise<void> {
        await this.Registerlink.click()
    }
}