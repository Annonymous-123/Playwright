// @ts-check

// @ts-nocheck

import { test, expect } from '@playwright/test';
import { promiseHooks } from 'v8';
//login to new page
test.only('Cart', async ({ page }) => {
  const email='Aby@example.com';
  const item='ZARA COAT 3';
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.locator('#userEmail').fill(email);
  await page.locator('#userPassword').fill("Aby123456");
  await page.locator('#login').click();
  //await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").first().waitFor();
  const itemNames= await page.locator(".card-body b").allTextContents();
  for(let i=0;i<itemNames.length;i++){
    if(itemNames[i]===item){
      await page.locator(".card-body").nth(i).locator('text= Add to Cart').click();
      break;
   
    }
  }
  await page. locator("[routerlink='/dashboard/cart']").click();
  // await page.locator('.cartSection h3').first().waitFor();
  // const itemsInCart=await page.locator('.cartSection h3').allTextContents();
  await page.locator("div li").first().waitFor();
  const bool=await page.locator(`h3:has-text("${item}")`).isVisible();
  expect(bool).toBeTruthy();
  await page.locator('button:has-text("Checkout")').click();
  await page.locator('[placeholder="Select Country"]').pressSequentially('Ind');
  const dropdown=page.locator('.ta-results');
  await dropdown.waitFor();
  const optionsCount=await dropdown.locator('button').count();
  for(let i=0;i<optionsCount;i++){
if(await dropdown.locator('button').nth(i).textContent()===" India"){
  await dropdown.locator('button').nth(i).click();
  break;
}
  }
await expect ( page.locator('.user__name label')).toHaveText(email);
await page.locator('.action__submit').click();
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