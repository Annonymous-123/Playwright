import {test as baseTest} from '@playwright/test';

interface TestFixtures {
    email: string;
    password: string;
    item: string;
  };


export const customTest = baseTest.extend<{testDataForOrder:TestFixtures}>({
    testDataForOrder:{
    email:"Aby@example.com",
    password:"Aby123456",
    item:"ZARA COAT 3"
}
});