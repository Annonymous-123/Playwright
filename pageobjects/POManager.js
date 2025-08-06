import LoginPage from '../pageobjects/LoginPage';
import DashboardPage from '../pageobjects/DashboardPage';
import CheckoutPage from '../pageobjects/CheckoutPage';


class POManager{

    constructor(page){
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