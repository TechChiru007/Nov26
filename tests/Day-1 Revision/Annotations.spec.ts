import {test ,expect} from '@playwright/test';
test('TC-1',async({page})=>{
    await page.goto('https://google.com');
});
test.skip('TC-2',async({page})=>{
    await page.goto('https://google.com');
});
test('TC-3',async({page})=>{
    test.slow();
    await page.goto('https://google.com');
});
test.only('TC-4',async({page})=>{
    await page.goto('https://google.com');
});
test.fail('TC-5',async({page})=>{
    await page.goto('https://google.com');
});