
import { expect } from '@playwright/test';

class CheckoutPage {

  constructor(page, item) {

    this.page = page;
    this.listItem = page.locator("div li");
    this.checkoutButton = page.locator('button:has-text("Checkout")');
    this.selectCountry = page.locator('[placeholder="Select Country"]');
    this.dropdown = page.locator('.ta-results');
    this.nameLabel = page.locator('.user__name label');
    this.submitButton = page.locator('.action__submit')

  }

  async verifyItemInCart(item) {
    await this.listItem.first().waitFor();
    const bool = await this.page.locator(`h3:has-text("${item}")`).isVisible();
    console.log(bool);
    expect(bool).toBeTruthy();

  }

  async checkoutItem() {

    await this.checkoutButton.click();
  }

  async placeOrder(countryCode, country) {
    await this.selectCountry.pressSequentially(countryCode);
    await this.dropdown.waitFor();
    const optionsCount = await this.dropdown.locator('button').count();
    for (let i = 0; i < optionsCount; i++) {
      const text = await this.dropdown.locator('button').nth(i).textContent()
      if (text.trim() === country) {
        await this.dropdown.locator('button').nth(i).click();
        break;
      }
    }

  }
  async verifyEmail(email) {
    await expect(this.nameLabel).toHaveText(email);
    await this.submitButton.click();

  }
}
export default CheckoutPage;