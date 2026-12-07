import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const dir=process.argv[2]; const out=process.argv[3];
const files=fs.readdirSync(dir).filter(f=>/.(jpe?g|png)$/i.test(f)).sort();
const W=300,H=200,cols=6; const rows=Math.ceil(files.length/cols);
const comps=[];
for(const [i,f] of files.entries()){
  const buf=await sharp(path.join(dir,f)).resize(W,H,{fit:'cover'}).toBuffer();
  const label=Buffer.from(`<svg width="${W}" height="22"><rect width="${W}" height="22" fill="black"/><text x="4" y="16" font-size="15" fill="white">${f.replace(/&/g,'&amp;')}</text></svg>`);
  comps.push({input:buf,left:(i%cols)*W,top:Math.floor(i/cols)*(H+22)+22},{input:label,left:(i%cols)*W,top:Math.floor(i/cols)*(H+22)});
}
await sharp({create:{width:cols*W,height:rows*(H+22),channels:3,background:'#fff'}}).composite(comps).jpeg().toFile(out);
console.log('sheet',files.length);
