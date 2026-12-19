const sharp=require('sharp'),fs=require('fs')
;(async()=>{
 const base=require('./arte.json')
 for(let k of ['tren','andes'])base[k]='data:image/webp;base64,'+(await sharp(k+'.png').webp({quality:95,alphaQuality:98}).toBuffer()).toString('base64')
 fs.writeFileSync('arte.json',JSON.stringify(base))
})()
