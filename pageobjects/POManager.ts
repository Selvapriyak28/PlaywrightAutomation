import {Page} from '@playwright/test'
import { Homepage } from './Homepage'
import { Registrationpage } from './Registrationpage'
import { Loginpage } from './Loginpage'
import { OpenNewAccount } from './OpenNewAccount'
import { Customercarelogo } from './Customercarelogo'

export class POManager
{
    private page:Page
    private homepage:Homepage
    private registerpage:Registrationpage
    private loginpage:Loginpage
    private opennewaccount:OpenNewAccount
    private customercarelogo:Customercarelogo

    constructor(page:Page)
    {
        this.page=page
        this.homepage=new Homepage(this.page)
        this.registerpage=new Registrationpage(this.page)
        this.loginpage=new Loginpage(this.page)
        this.opennewaccount=new OpenNewAccount(this.page)
        this.customercarelogo=new Customercarelogo(this.page)

    }

    getHomepage():Homepage
    {
        return this.homepage
    }

    getRegistrationpage():Registrationpage
    {
        return this.registerpage
    }

    getLoginpage():Loginpage
    {
        return this.loginpage
    }

    getOpenNewAccount():OpenNewAccount
    {
        return this.opennewaccount
    }

    getCustomercarelogo():Customercarelogo
    {
        return this.customercarelogo
    }
}