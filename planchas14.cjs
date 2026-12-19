const fs=require('fs'),sharp=require('sharp')
;(async()=>{
 const data=require('./arte.json')
 for(const id of ['Maestras','Azulejo'])data[id]='data:image/webp;base64,'+(await sharp(id+'.png').webp({quality:94,alphaQuality:99}).toBuffer()).toString('base64')
 fs.writeFileSync('arte.json',JSON.stringify(data))
})()
