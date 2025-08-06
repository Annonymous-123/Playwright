import LoginPage from '../pageobjects/LoginPage';
import DashboardPage from '../pageobjects/DashboardPage';
import CheckoutPage from '../pageobjects/CheckoutPage';
import { Page } from '@playwright/test';


export class POManager{
      loginPage: LoginPage;
      dashboardPage: DashboardPage;
      checkoutPage: CheckoutPage;
    constructor(page:Page){
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.checkoutPage = new CheckoutPage(page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }
    getCheckoutPage(){
        return this.checkoutPage;
    }
}

export default POManager;