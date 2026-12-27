import {POManager} from '../pageobjects/POManager'
import {customtest as test,expect} from '../fixture/testfixture'

test('registration',async({page,testdataForregistration})=>
{
    const pomanager=new POManager(page)
    const homepage=pomanager.getHomepage()
    await homepage.goto()
    
    const customercarelogo=pomanager.getCustomercarelogo()
    await customercarelogo.customerCareDetails(testdataForregistration.username,'abc@gmail.com',testdataForregistration.phonenumber,'This is a test message')
})