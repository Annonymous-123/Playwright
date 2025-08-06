// @ts-check

// @ts-nocheck

import { test, expect } from '@playwright/test';
import { customTest } from './utils/test-base.js';
import { promiseHooks } from 'v8';
import POManager from '../pageobjects/POManager.js';
import dataset from './utils/placeorderTestData.json' assert { type: 'json' };


//login to new page
for(const data of dataset){
test(`Cart ${data.item}` , async ({ page }) => {
  const url="https://rahulshettyacademy.com/client/#/auth/login"
  
  const loginPage = new POManager(page).getLoginPage();
  await loginPage.navigateToLoginPage(url);
  await loginPage.validLogin(data.email, data.password);

  //await page.waitForLoadState('networkidle');
   const dashboardPage = new POManager(page).getDashboardPage();
  await dashboardPage.searchProduct(data.item);
  await dashboardPage.goToCart();

  // await page.locator('.cartSection h3').first().waitFor();
  // const itemsInCart=await page.locator('.cartSection h3').allTextContents();
  const checkoutPage = new POManager(page).getCheckoutPage();
  await checkoutPage.verifyItemInCart(data.item);
  await checkoutPage.checkoutItem();
  await checkoutPage.placeOrder('IND', 'India');
  await checkoutPage.verifyEmail(data.email);


await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
const orderId=await page.locator('.em-spacer-1 label').last().textContent();
console.log(orderId);
await page.locator('[routerlink="/dashboard/myorders"]').first().click();

// const orderIds = await page.locator('[scope="row"]').allTextContents();
// console.log(orderIds);
// for(let i=0;i<orderIds.length;i++){
//   if(orderId?.includes(orderIds[i])){
//     await page.locator("button:has-text('View')").nth(i).click();
//     console.log("hi");
//   }
// }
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
}

customTest.only('Place Order',async({page, testDataForOrder})=>{
  const url="https://rahulshettyacademy.com/client/#/auth/login"
  
  const loginPage = new POManager(page).getLoginPage();
  await loginPage.navigateToLoginPage(url);
  await loginPage.validLogin(testDataForOrder.email, testDataForOrder.password);
});

//ui controls
test('ui controls', async ({page})=>{
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const userName=page.locator('#username');
  const signIn=page.locator('#signInBtn');
  const dropdown=page.locator('select.form-control');
  await dropdown.selectOption('consult');
  await page.locator('.customradio').last().click();
  await page.locator('#okayBtn').click();
  await expect(page.locator('.customradio').last()).toBeChecked();
  await page.locator('#terms').click();
  await expect(page.locator('#terms')).toBeChecked();
  await page.locator('#terms').uncheck();
 expect(await page.locator('#terms').isChecked()).toBeFalsy();
 await expect(page.locator('.blinkingText')).toHaveAttribute('class','blinkingText');
  // await page.pause();
})

//Child page
test('Child page',async ({browser})=>{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const [newPage]=await Promise.all([context.waitForEvent('page'),
await page.locator('.blinkingText').click()])
const text=await newPage.locator('.red a').textContent();
const userName=text?.split('@')[1];
console.log(userName);
// await page.locator("#username").fill(userName);
console.log(await page.locator("#username").textContent());
})