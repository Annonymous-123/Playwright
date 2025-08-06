import { test, expect } from '@playwright/test';


test('ann',async({page})=>{

page.goto("https://www.google.com");
page.waitForEvent('download');
page.getByRole()
})