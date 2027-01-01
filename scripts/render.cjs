const fs=require('node:fs');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const ffmpeg=require('ffmpeg-static');
const root=path.resolve(__dirname,'..');

// Optional local font. Windows falls back to Arial for the particle mask.
if(process.env.ANIMATION_FONT)GlobalFonts.registerFromPath(path.resolve(process.env.ANIMATION_FONT));
for(const file of ['C:/Windows/Fonts/consola.ttf','C:/Windows/Fonts/arialbd.ttf']){
  if(fs.existsSync(file))GlobalFonts.registerFromPath(file);
}
const variants={
  feed:{source:'feed.js',video:'feed-4x5.mp4',preview:'feed-4x5.png'},
  stories:{source:'stories.js',video:'stories-reels-9x16.mp4',preview:'stories-reels-9x16.png'}
};
async function render(name){
  const variant=variants[name];
  const {create,DURATION}=require(path.join(root,'src',variant.source));
  const canvas=createCanvas(1,1),scene=create(canvas,createCanvas,1.5);
  fs.mkdirSync(path.join(root,'videos'),{recursive:true});fs.mkdirSync(path.join(root,'previews'),{recursive:true});
  scene.frame(12);fs.writeFileSync(path.join(root,'previews',variant.preview),canvas.toBuffer('image/png'));
  const output=path.join(root,'videos',variant.video);
  if(!ffmpeg)throw new Error('FFmpeg indisponível nesta plataforma.');
  const child=spawn(ffmpeg,['-y','-f','rawvideo','-pix_fmt','rgba','-s',`${canvas.width}x${canvas.height}`,'-r','30','-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',output],{stdio:['pipe','ignore','pipe']});
  let details='';child.stderr.on('data',data=>{details=(details+data.toString()).slice(-4000)});
  child.stdin.on('error',()=>{});
  const done=once(child,'close');
  try{
    for(let i=0;i<DURATION*30;i++){
      scene.frame(i/30);
      if(!child.stdin.write(canvas.data()))await once(child.stdin,'drain');
      if(i%120===0)console.log(`${name}: ${i}/${DURATION*30} frames`);
    }
    child.stdin.end();const [code]=await done;
    if(code!==0)throw new Error(details);
    console.log(`Salvo: ${output} (${canvas.width} × ${canvas.height}, sem áudio)`);
  }catch(error){child.kill();throw error}
}
(async()=>{
  const selected=process.argv[2];
  if(selected&&!variants[selected])throw new Error('Use npm run render, npm run render:feed ou npm run render:stories.');
  for(const name of selected?[selected]:Object.keys(variants))await render(name);
})().catch(error=>{console.error(error.message);process.exitCode=1});
