const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs')
const c=createCanvas(1024,1024),g=c.getContext('2d')
g.shadowColor='#0b17474d';g.shadowBlur=30;g.shadowOffsetY=13
const tile=g.createLinearGradient(0,112,0,916);tile.addColorStop(0,'#353639');tile.addColorStop(1,'#101114')
g.fillStyle=tile;g.beginPath();g.roundRect(99,99,826,826,190);g.fill()
g.shadowColor='transparent'
for(let i=0;i<2;i++){
 g.save();g.beginPath();g.rect(i?529:0,0,495,1024);g.clip()
 let a=g.createLinearGradient(0,220,0,790)
 a.addColorStop(0,i?'#7966b6':'#6cb3eb');a.addColorStop(.65,i?'#ffad64':'#fff4cd');a.addColorStop(1,i?'#ad4653':'#477997')
 g.fillStyle=a;g.beginPath();g.arc(512,512,290,0,Math.PI*2);g.fill();g.clip()
 g.beginPath();g.arc(512,459,118,0,Math.PI*2);g.fillStyle=i?'#ffdf91':'#fffce8';g.fill()
 for(let k=0;k<2;k++){g.fillStyle=i?['#8b4345','#4e2b42'][k]:['#5482a0','#294664'][k];g.beginPath();g.moveTo(0,1024);g.lineTo(0,341+k*88);g.quadraticCurveTo(460,713+k*96,1024,430+k*28);g.lineTo(1024,1024);g.fill()}
 g.restore()}
fs.writeFileSync('Parallax.png',c.toBuffer('image/png'))
let png=[16,32,48,64,128,256].map(n=>{const a=createCanvas(n,n);a.getContext('2d').drawImage(c,0,0,n,n);return a.toBuffer('image/png')})
let h=Buffer.alloc(6+16*png.length),offset=h.length;h[2]=1;h[4]=png.length
png.forEach((p,i)=>{let j=6+16*i;h[j]=h[j+1]=[16,32,48,64,128,0][i];h[j+4]=1;h[j+6]=32;h.writeUInt32LE(p.length,j+8);h.writeUInt32LE(offset,j+12);offset+=p.length})
fs.writeFileSync('Parallax.ico',Buffer.concat([h,...png]))
