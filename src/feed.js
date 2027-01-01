(function(root){
  const W=720,H=900,DURATION=16;
  function create(canvas, makeCanvas, ratio=1){
    canvas.width=W*ratio;canvas.height=H*ratio;
    const c=canvas.getContext('2d');c.scale(ratio,ratio);
    let seed=2027;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    const points=[],stars=[];
    const mask=makeCanvas(W,750),m=mask.getContext('2d');
    function sample(text,y,size,color,spacing){
      m.clearRect(0,0,W,750);m.fillStyle='#fff';m.textAlign='center';m.font=`900 ${size}px Arial`;m.fillText(text,W/2,y);
      const data=m.getImageData(0,0,W,750).data;
      for(let py=0;py<750;py+=spacing)for(let px=0;px<W;px+=spacing){if(data[(py*W+px)*4+3]>140){
        points.push({x:px-W/2,y:py-430,z:(rand()-.5)*26,delay:rand()*2.8,r:rand(),color,angle:rand()*Math.PI*2,sx:rand()*W,sy:rand()*550,glyph:'01<>/{};:'[Math.floor(rand()*9)]});
      }}
    }
    sample('FELIZ',176,53,'#d5e4ff',4);sample('2027',367,220,'#efc77a',6);
    for(let i=0;i<160;i++)stars.push({x:rand()*W,y:rand()*565,r:rand()*1.2+.3,s:rand()*18+8});
    const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
    function text(s,x,y,size,color,align='left',font='Consolas, monospace'){c.fillStyle=color;c.font=`${size}px ${font}`;c.textAlign=align;c.fillText(s,x,y)}
    const lines=[
      ['// um novo ciclo começa aqui','#7187a7'],
      ['const ano = 2027;','#c3a4ff'],
      ['const dias = 365;','#c3a4ff'],
      ['', '#fff'],
      ['await universo.construir({','#93c5fd'],
      ['  mensagem: "Feliz 2027",','#efc77a'],
      ['  dia: 1,','#efc77a'],
      ['  possibilidades: Infinity','#efc77a'],
      ['});','#93c5fd'],
      ['', '#fff'],
      ['// 1 de 365 dias. Vamos criar.','#6ee7b7']
    ];
    function frame(t){
      c.fillStyle='#060a13';c.fillRect(0,0,W,H);
      let glow=c.createRadialGradient(360,300,0,360,300,460);glow.addColorStop(0,'#142039');glow.addColorStop(1,'#060a13');c.fillStyle=glow;c.fillRect(0,0,W,570);
      c.globalAlpha=.25;c.strokeStyle='#31445e';c.lineWidth=1;
      for(let i=-8;i<9;i++){c.beginPath();c.moveTo(360+i*35,510);c.lineTo(360+i*210,570);c.stroke()}
      for(let y=515;y<570;y+=((y-500)/5+4)){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.globalAlpha=1;
      for(const s of stars){let y=(s.y+t*s.s)%570;c.globalAlpha=.25+.35*Math.sin(s.x+t);c.fillStyle='#91afdb';c.fillRect(s.x,y,s.r,s.r)}c.globalAlpha=1;
      text('01.01.2027',36,43,15,'#8293ac');text('NEW YEAR / NEW COMMIT',684,43,13,'#8293ac','right');
      c.fillStyle='#6ee7b7';c.beginPath();c.arc(40,78,3,0,7);c.fill();text(t<8?'CONSTRUINDO O PRÓXIMO CAPÍTULO':'PRÓXIMO CAPÍTULO INICIADO',53,83,12,'#91a5c3');
      const rot=Math.sin(t*.65)*.07;
      for(const p of points){
        const a=ease((t-.6-p.delay)/3.7);const tx=360+p.x*Math.cos(rot)+p.z*Math.sin(rot),ty=430+p.y;
        const x=p.sx*(1-a)+tx*a+Math.sin(p.angle+t*1.3)*(1-a)*45;
        const y=p.sy*(1-a)+ty*a+Math.cos(p.angle+t)*(1-a)*45;
        c.globalAlpha=(.12+.88*a)*(t<.5?t*2:1);c.fillStyle=p.color;c.font='7px Consolas, monospace';c.textAlign='center';c.fillText(p.glyph,x,y);
      }c.globalAlpha=1;
      const reveal=ease((t-7)/1.2);c.globalAlpha=reveal;
      text('1 DE 365 DIAS',360,426,29,'#e4ebf7','center');
      text('Um novo ano. Infinitas possibilidades.',360,462,18,'#8293ac','center');
      const cols=73,sz=5,gap=3;const start=(W-cols*(sz+gap))/2;
      for(let i=0;i<365;i++){c.fillStyle=i===0?'#efc77a':'#25334a';c.fillRect(start+(i%cols)*8,487+Math.floor(i/cols)*8,sz,sz)}
      text('DAY 001',70,548,12,'#efc77a');text('364 oportunidades pela frente',650,548,12,'#8293ac','right');c.globalAlpha=1;
      c.fillStyle='#0b1220';c.fillRect(24,578,672,293);c.strokeStyle='#243147';c.strokeRect(24.5,578.5,671,292);
      c.fillStyle='#111c2c';c.fillRect(25,579,670,35);
      ['#fb7185','#efc77a','#6ee7b7'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.arc(46+i*18,597,4,0,7);c.fill()});
      text('ano-novo.js',360,603,14,'#a6b7d0','center');text('JavaScript',674,603,11,'#7187a7','right');
      let remaining=Math.floor(Math.max(0,t-.3)*37);
      for(let i=0;i<lines.length;i++){
        text(String(i+1).padStart(2,'0'),42,640+i*19,13,'#3e526f');let s=lines[i][0];let shown=s.slice(0,Math.max(0,remaining));text(shown,79,640+i*19,17,lines[i][1]);
        if(remaining>=0&&remaining<=s.length&&Math.floor(t*3)%2===0)text('▌',79+shown.length*9.35,640+i*19,17,'#6ee7b7');
        remaining-=s.length+8;
      }
      text(t<11?'● renderizando partículas...':'✓ build concluído · feliz 2027',42,856,12,t<11?'#8293ac':'#6ee7b7');
      text('git commit -m "primeiro dia de um novo começo"',360,892,10,'#536782','center');
    }
    return {frame,duration:DURATION};
  }
  if(typeof module!=='undefined')module.exports={create,W,H,DURATION};else root.NewYear={create,W,H,DURATION};
})(typeof window!=='undefined'?window:this);
