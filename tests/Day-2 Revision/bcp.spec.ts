//browser context page
import { test, expect} from '@playwright/test';
test('tc1',async({browser})=>{
   let context=  await browser.newContext({
    viewport:{width:1280 ,height:1080},
    locale: 'en',
 });
   let page1 = await context.newPage();
   let page2= await context.newPage();

  await page1.goto("https://Google.com");
  await page2.goto("https://facebook.com");

  await context.close();
})
