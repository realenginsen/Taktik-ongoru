const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{const [mode,tlp,out]=process.argv.slice(2);const TL=JSON.parse(fs.readFileSync(tlp));
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(async tl=>{setTL(tl);if(window.READY)await window.READY;await document.fonts.load('100px Bangers','İŞĞÜÇÖ');await document.fonts.load('800 60px Baloo','İŞĞÜÇÖ');await document.fonts.ready},TL);
const el=await p.$('canvas');
if(mode==='preview'){fs.mkdirSync(out,{recursive:true});for(const[nm,[a,c]]of Object.entries(TL.scenes)){for(const f of [0.3,0.85]){const t=a+(c-a)*f;await p.evaluate(t=>draw(t),t);await el.screenshot({path:`${out}/${nm}_${f}.jpg`,type:'jpeg',quality:70})}}}
else{const fps=30,N=Math.round(TL.total*fps);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+fps,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
 const I0=Math.round((+process.env.START||0)*fps);for(let i=I0;i<N;i++){await p.evaluate(t=>draw(t),i/fps);const buf=await el.screenshot({type:'jpeg',quality:88});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%300==0)console.log('frame',i,'/',N)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})();
