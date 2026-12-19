// RR-REQ-020, 022. Run old and new builds against one isolated browser origin.
const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const old=fs.readFileSync('tests/fixtures/ecfc424.html','utf8');
const current=fs.readFileSync('Runway Realistic.html','utf8');
async function check(b){
  const context=await b.newContext();
  const base='http://127.0.0.1:54321/';
  await context.route('**/*',route=>route.fulfill({contentType:'text/html',body:route.request().url()===base+'old'?old:current}));
  const a=await context.newPage();
  const c=await context.newPage();
  await a.goto(base+'old');
  await a.waitForSelector('.pick');
  await a.evaluate(()=>localStorage.setItem(key,JSON.stringify({...state,pack:[0],pet:0,gems:123})));
  await a.reload();
  await a.waitForSelector('.pick');
  assert.equal(await a.evaluate(()=>state.version),1);
  await c.goto(base+'new');
  await c.waitForSelector('.album');
  await c.locator('button[data-action=pet][data-value="0"]').click();
  await c.waitForFunction(()=>state.ready && !busy);
  const saved=await c.evaluate(()=>localStorage.getItem(key));
  assert.equal(JSON.parse(saved).version,2);
  await a.keyboard.press('ArrowLeft');
  await a.waitForFunction(()=>temporary && !busy,null,{timeout:3000});
  await a.keyboard.press('ArrowRight');
  await a.waitForFunction(()=>state.look.length===1);
  assert.equal(await a.evaluate(()=>localStorage.getItem(key)),saved);
  await c.reload();
  await c.waitForSelector('.pick');
  assert.deepEqual(await c.evaluate(()=>[state.gems,state.pet,petBonus(state),state.pack.length]),[123,0,10,1]);
  console.log('V1 migrated, stale old tab kept out, book, balance and charm preserved');
  await context.close();
}
(async()=>{const b=await chromium.launch({channel:'chrome'});try{await check(b);}finally{await b.close()}})();
