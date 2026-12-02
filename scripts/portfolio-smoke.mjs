import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=process.env.PREVIEW_URL||'http://localhost:4173';
const browser=await chromium.launch();
try {
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const page=await browser.newPage({viewport,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url,{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:'Devashish',exact:true,level:1}).waitFor();
  await page.getByRole('button',{name:'Next project'}).click();
  await page.locator('.cin-project').first().click();
  await page.getByRole('dialog').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({state:'hidden'});
  assert.equal(await page.getByRole('dialog').count(),0);
  await page.getByRole('button',{name:'Ask Dev AI'}).click();
  await page.getByRole('button',{name:'Tell me about TruckMate'}).click();
  await page.locator('.cin-question').waitFor();
  assert.match(await page.locator('.cin-messages').innerText(),/truck|logistics/i);
  await page.getByRole('button',{name:'Clear conversation'}).click();
  await page.locator('.cin-question').first().waitFor({state:'hidden'});
  assert.equal(await page.locator('.cin-question').count(),0);
  await page.getByRole('button',{name:'Close chat'}).click();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('Passed',viewport);
 }
}finally{await browser.close()}
