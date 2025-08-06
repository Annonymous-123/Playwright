import { test, expect } from '@playwright/test';

test('Calander Test', async ({ page }) => {
   
   const day=10;
   const month='7';
   const year=2023;
    const expectedList = [month,day,year];
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator('.react-date-picker').click();
    await page.locator('.react-calendar__navigation__label__labelText').click(); 
    await page.locator('.react-calendar__navigation__label__labelText').click(); 
    await page.getByText(year).click();
    await page.locator('.react-calendar__tile').nth(Number(month-1)).click();
    await page.locator('//abbr[text()="'+day+'"]').click();
    const inputs = page.locator(".react-date-picker__inputGroup input");
     for (let index = 0; index <inputs.length; index++)
    {
        const value =inputs[index].getAttribute("value");
        expect(value).toEqual(expectedList[index]);
    }
 
});