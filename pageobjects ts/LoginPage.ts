import { Locator } from "@playwright/test";
import {Page} from "@playwright/test";

class LoginPage{

page:Page;
usernameField:Locator;
passwordField:Locator;
loginButton:Locator;

constructor(page:Page){
  this.page=page
    this.usernameField =page.locator('#userEmail') ;
    this.passwordField = page.locator('#userPassword');
    this.loginButton =page.locator('#login');
  }

  async navigateToLoginPage(url:string){ 
     await this.page.goto(url);
    }

  async validLogin(username:string,password:string){
   
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
    }
}

export default LoginPage;