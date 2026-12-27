
import { POManager } from '../pageobjects/POManager'
import { customtest as test,expect } from '../fixture/testfixture'

test('registration', async ({ page, testdataForregistration }) => {
    const pomanager = new POManager(page)
    const homepage = pomanager.getHomepage()
    await homepage.goto()
    await homepage.click()

    const register = pomanager.getRegistrationpage()
    await register.userRegistration(
        testdataForregistration.firstname,
        testdataForregistration.lastname,
        testdataForregistration.address,
        testdataForregistration.city,
        testdataForregistration.state,
        testdataForregistration.zipcode,
        testdataForregistration.phonenumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password

    )
    await register.clickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})