import {Page, Locator} from '@playwright/test'

export class Customercarelogo {
    private page: Page
    private logo: Locator
    private name:Locator
    private email:Locator
    private phoneno:Locator
    private message:Locator
    private submitbutton:Locator

    constructor(page: Page) {
        this.page = page
        this.logo = page.locator('.contact')
        this.name = page.locator('#name')
        this.email = page.locator('#email')
        this.phoneno = page.locator('#phone')
        this.message = page.locator('#message')
        this.submitbutton = page.getByRole('button', { name: 'Send to Customer Care' })
    }

    async customerCareDetails(name: string, email: string, phoneno: string, message: string): Promise<void> {
        await this.logo.click()
        await this.name.fill(name)
        await this.email.fill(email)
        await this.phoneno.fill(phoneno)
        await this.message.fill(message)
        await this.submitbutton.click()
    }
}