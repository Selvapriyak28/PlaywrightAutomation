import {test,Page,Locator} from '@playwright/test'

export class Loginpage
{
    private page:Page
    private Username:Locator
    private Password:Locator
    private loginButton:Locator

    constructor(page:Page)
    {
        this.page=page
        this.Username= page.locator('input[name="username"]')
        this.Password=page.locator('input[name="password"]')
        this.loginButton=page.getByRole('button',{name:'Log In'})
    }

    async loginDetails(username:string,password:string):Promise<void>
    {
     await this.Username.fill(username)
     await this.Password.fill(password)
     await this.loginButton.click()
    }

    
}