import { Page, Locator } from '@playwright/test'

export class Registrationpage {
    private page: Page
    private Firstname: Locator
    private Lastname: Locator
    private Address: Locator
    private City: Locator
    private State: Locator
    private Zipcode: Locator
    private PhoneNumber: Locator
    private SSN: Locator
    private Username: Locator
    private Password: Locator
    private Confirm: Locator
    private RegisterButton: Locator

    constructor(page: Page) {
        this.page = page
        this.Firstname = page.locator('input[name="customer.firstName"]')
        this.Lastname = page.locator('input[name="customer.lastName"]')
        this.Address = page.locator('input[name="customer.address.street"]')
        this.City = page.locator('input[name="customer.address.city"]')
        this.State = page.locator('input[name="customer.address.state"]')
        this.Zipcode = page.locator('input[name="customer.address.zipCode"]')
        this.PhoneNumber = page.locator('input[name="customer.phoneNumber"]')
        this.SSN = page.locator('input[name="customer.ssn"]')
        this.Username = page.locator('input[name="customer.username"]')
        this.Password = page.locator('input[name="customer.password"]')
        this.Confirm = page.locator('input[name="repeatedPassword"]')
        this.RegisterButton = page.getByRole('button', { name: 'Register' })
    }

    async userRegistration(
        fname: string,
        lname: string,
        address: string,
        city: string,
        state: string,
        zipcode: string,
        phone: string,
        ssn: string,
        username: string,
        pass: string,
    ): Promise<void> {
        await this.Firstname.fill(fname)
        await this.Lastname.fill(lname)
        await this.Address.fill(address)
        await this.City.fill(city)
        await this.State.fill(state)
        await this.Zipcode.fill(zipcode)
        await this.PhoneNumber.fill(phone)
        await this.SSN.fill(ssn)
        await this.Username.fill(username)
        await this.Password.fill(pass)
        await this.Confirm.fill(pass)

    }

    async clickOnRegisterButton(): Promise<void> {
        await this.RegisterButton.click()
    }
}