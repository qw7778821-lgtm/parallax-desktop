const fs=require('node:fs'),assert=require('node:assert/strict'),{createCanvas,loadImage}=require('@napi-rs/canvas')
const html=fs.readFileSync(__dirname+'/Parallax.html','utf8'),src=html.split('<script>')[1].split('</script>')[0]
const nodes={},el=id=>nodes[id]??=Object.assign(id==='picture'||id==='inspect'?createCanvas(464,296):{},{id,style:{},clientWidth:1024,clientHeight:650,classList:{toggle(){}},setAttribute(){},getBoundingClientRect(){return {x:0,y:0,width:800,height:410}},click(){this.onclick?.()}})
const document={getElementById:el,createElement:()=>createCanvas(1,1)},win={}
const run=new Function('document','window','assert','fs','requestAnimationFrame','createImageBitmap','setTimeout','out',src+`
if(out)fs.writeFileSync(out+'/demo.png',exportCanvas().toBuffer('image/png'))
assert.ok(selfTest())
assert.equal(cache.count,8000)
let png=exportCanvas().toBuffer('image/png')
function pixel(x,y){return [...pic.getContext('2d').getImageData(x,y,1,1).data]}
assert.deepEqual(pixel(100,90),[255,117,51,255]);assert.notDeepEqual(pixel(200,150),pixel(100,90))
const ab=canvas(120,50),cd=canvas(100,20)
for(let [i,b] of [ab,cd].entries()){const g=b.getContext('2d');g.fillStyle=i?'#e15743':'#89acff';g.fillRect(0,0,b.width,b.height)}
install([ab,cd]);assert.deepEqual(pixel(10,20),[137,172,255,255]);assert.deepEqual(pixel(68,20),[225,87,67,255])
assert.deepEqual(pixel(119,0),[255,255,255,255]);$('flip').click();assert.deepEqual(pixel(68,20),[137,172,255,255])
$('delta').click();assert.equal(cache.count,6000)
install([cd,cd]);$('delta').click();assert.equal(cache.count,0)
$('clear').click();assert.equal(pic.width,1)
return png`)
;(async()=>{
 const png=run(document,win,assert,fs,fn=>fn(),()=>{},()=>{},process.argv[2]);let p=await loadImage(png)
 assert.equal(p.width,480);assert.equal(p.height,300)
 console.log('PASS A/B split, centering, RGB comparison, threshold, swap, overlay, lens, PNG and clear')
})()
