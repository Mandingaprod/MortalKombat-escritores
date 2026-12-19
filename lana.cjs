const fs=require('fs'),sharp=require('sharp')
;(async()=>{
 const data=require('./arte.json')
 data.sueter='data:image/webp;base64,'+(await sharp('Sueter.png').webp({quality:94,alphaQuality:99}).toBuffer()).toString('base64')
 fs.writeFileSync('arte.json',JSON.stringify(data))
})()
