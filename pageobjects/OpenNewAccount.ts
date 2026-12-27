import {Page,Locator} from '@playwright/test'

export class OpenNewAccount
{
    private page:Page
    private openNewAccount:Locator
    private firstdd:Locator
    private seconddd:Locator
    private openNewAccountButton:Locator

    constructor(page:Page)
    {
        this.page=page
        this.openNewAccount= page.getByRole('link',{name:'Open New Account'})
        this.firstdd= page.locator('#type')
        this.seconddd=page.locator('#fromAccountId')
        this.openNewAccountButton= page.getByRole('button',{name:'Open New Account'})
    }
    
    async accountCreation():Promise<void>
    {
       await this.openNewAccount.click()
       await this.firstdd.selectOption({value:"1"})
       await this.seconddd.selectOption({label:"21669"})
       await this.openNewAccountButton.click()

    }
}