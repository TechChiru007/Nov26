import {test, expect} from '@playwright/test';
test.describe("login page test case",()=>{
    test.use({
        viewport:{width:1280,height:1080},
        locale:'en-US'
    });
    test("tc-1",async({page})=>{
       await page.goto("");
    });
    test("tc-2",async({page})=>{
       await page.goto("");
    });
})