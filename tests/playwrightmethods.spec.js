import { test, expect } from '@playwright/test';
test('Rewriting with Playwright', async ({page}) => {
   const email='Aby@example.com';
  const item='ZARA COAT 3';
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.getByPlaceholder('email@example.com').fill(email);
  await page.getByPlaceholder('enter your passsword').fill("Aby123456");
  await page.getByRole('button',{name:"Login"}).click();
  await page.locator(".card-body b").first().waitFor();
 await page.locator(".card-body b").filter({hasText: item}).getByRole('button',{name:'Add to Cart'}).click();
 await page.getByRole('listitem').getByRole('button',{name:"Cart"}).click();

  await page.locator("div li").first().waitFor();
expect (await page.getByText(item).isVisible()).toBeTruthy();
  await page.getByText("Checkout").click();
  await page.getByPlaceholder("Select Country").pressSequentially('Ind');
 await page.getByRole('button', {name: 'India'}).nth(1).click();
await expect ( page.getByText(email)).isVisible().toBeTruthy();
await page.getByText('Place Order ').click();
await expect(page.getByText('Thankyou for the order.')).toBeVisible();

const orderId=await page.locator('.em-spacer-1 label').last().textContent();

await page.locator('[routerlink="/dashboard/myorders"]').first().click();
await page.locator("tbody").waitFor();
const OrderRows=await page.locator('tbody tr');
for(let i=0;i<await OrderRows.count();i++){
const rowOrderId= await OrderRows.nth(i).locator('th').textContent();
if(rowOrderId && orderId?.includes(rowOrderId)){
  await OrderRows.nth(i).locator('td button').first().click();
  break;
}
}
const orderDetailId=await page.locator('.col-text').textContent();
  expect(orderId?.includes(orderDetailId)).toBeTruthy();

});