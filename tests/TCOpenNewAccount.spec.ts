import { POManager } from '../pageobjects/POManager'
import { customtest as test,expect } from '../fixture/testfixture'

test('registration', async ({ page, testdataForregistration }) => {
    const pomanager = new POManager(page)
    const homepage = pomanager.getHomepage()
    await homepage.goto()
    await homepage.click()

   const loginpage=pomanager.getLoginpage()
   await loginpage.loginDetails(testdataForregistration.username,testdataForregistration.password)

   await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm')

   const opennewaccount=pomanager.getOpenNewAccount()
   await opennewaccount.accountCreation()

   await expect(page.locator('#openAccountResult')).toContainText
   ('Account Opened!')
})