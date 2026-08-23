import { expect } from "@playwright/test";
import logindata from '../testdata/login.json'

export class LoginPage{
    constructor(page){
        this.page=page,
        this.username=page.locator('//input[@name="user_name"]'),
        this.password=page.locator('//input[@name="user_password"]'),
        this.loginButton=page.getByRole('button',{name:"Login"}),
        this.homePage=page.locator('//a[@href="index.php?action=index&module=Home"]'),
        this.userIcon=page.locator('//img[@src="themes/softed/images/user.PNG"]'),
        this.signOut=page.locator('//a[text()="Sign Out"]'),
        this.invalidErrorMessage=page.locator('//div[@class="errorMessage"]')
    }
    async launch(){
        //await this.page.goto(url);
        await this.page.goto(logindata.url);
        //await expect(this.page).toHaveURL(url)
    }
    async logindetail(){
        await this.username.fill(logindata.userName);
       // await expect(this.username).toHaveValue(username)
        await this.password.fill(logindata.passWord);
        //await expect(this.password).toHaveValue(password)
        await this.loginButton.click();
    }
    //async verifyHomePage(){
        //await expect(this.page).toHaveURL(logindata.Homeurl);
        //await expect(this.homePage).toBeVisible();
   // }
   

}

