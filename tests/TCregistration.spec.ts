/*import {test,expect} from '@playwright/test'
import {Homepage} from '../pageobjects/Homepage'
import { Registrationpage } from '../pageobjects/Registrationpage'

test('registration',async({page})=>
{
    const homepage=new Homepage(page)
    await homepage.goto()
    await homepage.click()

    const register=new Registrationpage(page)
    await register.userRegistration('priya','aw','saket','New delhi',
        'Delhi','112345','0987654321','11','js','awsas')
        await register.clickOnRegisterButton()

        await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})*/

import {test,expect} from '@playwright/test'
import { POManager } from '../pageobjects/POManager'

test('registration',async({page})=>
{
    const pomanager=new POManager(page)
    const homepage=pomanager.getHomepage()
    await homepage.goto()
    await homepage.click()

    const register=pomanager.getRegistrationpage()
    await register.userRegistration('priya','aw','saket','New delhi',
        'Delhi','112345','0987654321','11','js','awsas')
        await register.clickOnRegisterButton()

        await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})