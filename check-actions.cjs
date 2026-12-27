const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch(process.env.USE_CHROME?{channel:'chrome'}:{})
 try{
  const p=await browser.newPage()
  await p.goto(pathToFileURL(__dirname+'/Parallax.html').href)
  await p.evaluate(()=>{
   const a=canvas(1060,750),b=canvas(1060,750)
   b.getContext('2d').fillRect(1041,687,1,1)
   install([a,b]);$('delta').click()
  })
  await p.focus('#level')
  await p.keyboard.press('Shift+ArrowRight')
  const shifted=await p.evaluate(()=>[dx,threshold])
  await p.keyboard.press('Shift+ArrowLeft')
  await p.keyboard.press('ArrowRight')
  const adjusted=await p.evaluate(()=>[dx,threshold])
  await p.click('#lens')
  const point=await p.evaluate(()=>focusPoint)
  await p.click('#zoom')
  await p.evaluate(()=>{focusPoint=[0,0];stage.scrollTop=0})
  await p.keyboard.press('d')
  assert.deepEqual(await p.evaluate(()=>focusPoint),[1041,687])
  assert.ok(await p.evaluate(()=>stage.scrollTop>0))
  await p.keyboard.press('Shift+Alt+ArrowLeft')
  await p.keyboard.press('d')
  assert.deepEqual(await p.evaluate(()=>focusPoint),[1031,687])
  const stale=await p.evaluate(async()=>{
   let release,saved=0
   const proto=HTMLCanvasElement.prototype,encode=proto.toBlob
   const orig=HTMLAnchorElement.prototype.click
   HTMLAnchorElement.prototype.click=()=>saved++
   try{
    await new Promise(resolve=>{
     proto.toBlob=function(done,type){encode.call(this,blob=>{release=()=>done(blob);resolve()},type)}
     $('save').click()
    })
    install([canvas(10,10),canvas(10,10)])
    release()
    return saved
   }finally{proto.toBlob=encode;HTMLAnchorElement.prototype.click=orig}
  })
  console.log({shifted,adjusted,point,stale})
  assert.deepEqual(shifted,[1,12]);assert.deepEqual(adjusted,[0,13])
  assert.deepEqual(point,[1041,687]);assert.equal(stale,0)
  await p.click('#delta')
  await p.keyboard.press('d')
  assert.equal(await p.evaluate(()=>cache.count),0)
  assert.equal(await p.textContent('#notice'),'当前阈值下没有差异')
  const nativeSaves=await p.evaluate(async()=>{
   const messages=[]
   const original=FileReader.prototype.readAsDataURL
   window.webkit={messageHandlers:{savePNG:{postMessage:data=>messages.push(data)}}}
   try{
    for(const replace of [true,false]){
     let resume
     await new Promise(resolve=>{
      FileReader.prototype.readAsDataURL=function(blob){
       const cb=this.onload
       this.onload=()=>{resume=()=>cb.call(this);resolve()}
       original.call(this,blob)
      }
      $('save').click()
     })
     if(replace)install([canvas(11,11),canvas(11,11)])
     resume()
    }
    return messages.map(data=>data.startsWith('iVBORw0KGgo'))
   }finally{FileReader.prototype.readAsDataURL=original;delete window.webkit}
  })
  assert.deepEqual(nativeSaves,[true])
  console.log('PASS focused range, single-pixel location, obsolete export, identical pair')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
