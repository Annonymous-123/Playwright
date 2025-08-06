import base from '@playwright/test';

export const customTest = base.test.extend({
    testDataForOrder:{
     email:"Aby@example.com",
  password:"Aby123456",
  item:"ZARA COAT 3"
}
});