class LoginPage{

constructor(page){
  this.page=page
    this.usernameField =page.locator('#userEmail') ;
    this.passwordField = page.locator('#userPassword');
    this.loginButton =page.locator('#login');
  }

  async navigateToLoginPage(url){ 
     await this.page.goto(url);
    }

  async validLogin(username,password){
   
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
    }
}

export default LoginPage;