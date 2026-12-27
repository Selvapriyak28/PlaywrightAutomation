import {test,expect} from '@playwright/test'
import { POManager } from '../pageobjects/POManager'
import testdata from '../utils/parabank.json'

testdata.forEach((data)=>
{
test(`registration ${data.username}`,async({page})=>
{
    const pomanager=new POManager(page)
    const homepage=pomanager.getHomepage()
    await homepage.goto()
    await homepage.click()

    const register=pomanager.getRegistrationpage()
    await register.userRegistration(
        data.firstname,
        data.lastname,
        data.address,
        data.city,
        data.state,
        data.zipcode,
        data.phonenumber,
        data.ssn,
        data.username,
        data.password,
    )
        await register.clickOnRegisterButton()

        await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})
})