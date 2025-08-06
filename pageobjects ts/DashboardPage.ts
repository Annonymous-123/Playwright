import { Page, Locator } from "@playwright/test";
class DashboardPage{
  page: Page;
  products: Locator;
  productsText: Locator;
  cart: Locator;

    constructor(page: Page) {
    this.page = page;
    this.products=page.locator(".card-body");
    this.productsText=page.locator(".card-body b");
    this.cart=page.locator("[routerlink='/dashboard/cart']");
    }
    
    async searchProduct(productName: string) {
        await this.productsText.first().waitFor();
  const itemNames= await this.productsText.allTextContents();
  for(let i=0;i<itemNames.length;i++){
    if(itemNames[i]===productName){
      await this.products.nth(i).locator('text= Add to Cart').click();
      break;
   
    }
  }
    }

    async goToCart(){
          await this.cart.click();
    }
}
export default DashboardPage;