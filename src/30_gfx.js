/* ---------- кэш и примитивы ---------- */
const SPR=new Map(),GS=new Map(),BGC=new Map(),UIC=new Map(),TXT=new Map(),LI=[];
let FL=false,camR=0,lc=null,lx=null;
const md=(a,n)=>((a%n)+n)%n,hs=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
function mk(w,h,fn,q){
  const s=retro?1/RS:(q||Q),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*s-.01));c.height=Math.max(1,Math.ceil(h*s-.01));
  const o=g,f=FL;g=c.getContext('2d');g.scale(s,s);FL=false;try{fn()}finally{g=o;FL=f}c.lw=w;c.lh=h;c.s=s;return c}
function spr(k,w,h,fn,q){let c=SPR.get(k);if(!c)SPR.set(k,c=mk(w,h,fn,q));return c}
function uic(k,w,h,fn){let c=UIC.get(k);if(!c)UIC.set(k,c=mk(w,h,fn));return c}
function put(c,x,y){g.drawImage(c,x,y,c.lw,c.lh)}
function pat(k,T,fn){let p=SPR.get(k);if(!p){const c=mk(T,T,fn);p=g.createPattern(c,'repeat');try{p.setTransform(new DOMMatrix([1/c.s,0,0,1/c.s,0,0]))}catch(e){}SPR.set(k,p)}return p}
const col=c=>FL?'#ffffff':c;
function ell(x,y,rx,ry,c,rot){g.fillStyle=col(c);g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot||0,0,TAU);g.fill()}
function dome(x,y,rx,ry,c){g.fillStyle=col(c);g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,Math.PI,0);g.fill()}
function poly(c,p){g.fillStyle=col(c);g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function rr(x,y,w,h,r,c){g.fillStyle=col(c);g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function line(c,w,p){g.strokeStyle=col(c);g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()}
function lin(x0,y0,x1,y1,st){const r=g.createLinearGradient(x0,y0,x1,y1);for(const[o,c]of st)r.addColorStop(o,c);return r}
function starPath(x,y,r,rot){g.beginPath();for(let i=0;i<10;i++){const a=(rot||0)-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()}
function star(x,y,r,c,rot){g.fillStyle=col(c);starPath(x,y,r,rot);g.fill()}
/* свечение — заранее нарисованный кружок, а не градиент на каждый кадр */
function gspr(c){let s=GS.get(c);if(!s){s=mk(64,64,()=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c+'ff');r.addColorStop(.3,c+'88');r.addColorStop(.65,c+'22');r.addColorStop(1,c+'00');g.fillStyle=r;g.fillRect(0,0,64,64)},1);GS.set(c,s)}return s}
function glow(x,y,r,c,a){if(r<=0)return;g.globalAlpha=a===undefined?1:clamp(a,0,1);g.drawImage(gspr(c),x-r,y-r,r*2,r*2);g.globalAlpha=1}
function lit(x,y,r,c,a){LI.push(x,y,r,c,a===undefined?1:a)}
function flush(){SPR.clear();GS.clear();BGC.clear();UIC.clear();TXT.clear();lc=null}

/* ---------- дали: небо и слои параллакса ---------- */
const TW=1200;
function wrap(fn){for(const d of[-TW,0,TW]){g.save();g.translate(d,0);fn();g.restore()}}
const tri=u=>{u-=Math.floor(u);return 4*Math.abs(u-.5)-1};
function ridge(c,R,base,fa,up){
  const ph=fa.map(()=>R());g.fillStyle=c;g.beginPath();g.moveTo(0,up?0:H);
  for(let x=0;x<=TW;x+=6){let y=base;for(let k=0;k<fa.length;k++){const u=x/TW*fa[k][0]+ph[k];y+=fa[k][1]*(fa[k][2]?tri(u):Math.sin(u*TAU))}g.lineTo(x,y)}
  g.lineTo(TW,up?0:H);g.fill()}
function pine(x,b,h,w,c){for(let i=0;i<4;i++){const u=i/4,ww=w*(1-u*.62),y1=b-h*(.1+u*.22),y0=b-h*(.42+u*.2);poly(c,[x-ww/2,y1,x+ww/2,y1,x,i==3?b-h:y0])}rr(x-w*.06,b-h*.12,w*.12,h*.14,0,c)}
function blobs(R,n,w,h){const a=[];for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5;a.push([(u-.5)*w*.8+(R()-.5)*w*.1,-(Math.sin(u*Math.PI)*.5+R()*.25)*h,w*(.14+.12*Math.sin(u*Math.PI)+R()*.05)])}return a}
function cloud(x,y,bl,c1,c2){for(const[dx,dy,r]of bl)ell(x+dx,y+dy+r*.3,r*1.05,r*.72,c2);for(const[dx,dy,r]of bl)ell(x+dx-r*.05,y+dy,r,r*.7,c1)}
const SKY=[
 [[0,'#0c0820'],[.5,'#1c1446'],[1,'#30246e']],
 [[0,'#050a22'],[.55,'#12244f'],[.85,'#1d4a68'],[1,'#2a6a72']],
 [[0,'#2a2a72'],[.4,'#6a55a8'],[.7,'#e8807a'],[.9,'#ffc890'],[1,'#ffe2b0']]];
function paintSky(n){
  const R=rng(31+n);g.fillStyle=lin(0,0,0,H,SKY[n]);g.fillRect(0,0,W,H);
  if(n==0){glow(W*.5,330,520,'#4a3aa8',.4);glow(W*.2,180,260,'#2a6a9a',.25);glow(W*.85,240,300,'#7a3aa8',.22)}
  if(n==1){
    for(let i=0;i<110;i++){g.globalAlpha=.3+R()*.7;g.fillStyle='#ffffff';const s=R()<.15?2.4:1.4;g.fillRect(R()*W,R()*330,s,s)}g.globalAlpha=1;
    const mx=W*.72,my=112;glow(mx,my,230,'#9fc4ff',.45);glow(mx,my,90,'#e8f2ff',.8);ell(mx,my,44,44,'#f2f6ff');
    ell(mx-14,my-10,9,8,'#d5deee');ell(mx+12,my+14,12,10,'#d5deee');ell(mx+18,my-18,5,5,'#d5deee');ell(mx-18,my+18,5,4,'#dbe3f1');
    glow(W*.5,H,480,'#2a8a8a',.35)}
  if(n==2){
    for(let i=0;i<40;i++){g.globalAlpha=R()*.6;g.fillStyle='#ffffff';g.fillRect(R()*W,R()*150,1.6,1.6)}g.globalAlpha=1;
    const sx=W*.3,sy=392;glow(sx,sy,420,'#ffe6a8',.7);glow(sx,sy,150,'#fff6dc',.9);ell(sx,sy,52,52,'#fffaea');
    for(let i=0;i<7;i++){g.globalAlpha=.16;ell(R()*W,60+R()*200,120+R()*160,5+R()*5,'#ffffff')}g.globalAlpha=1}
}
const LAY=[
 [{f:.1,q:1,p(R){
    ridge('#2b2463',R,120,[[2,40],[5,22,1],[11,10,1]],1);ridge('#2b2463',R,425,[[1,30],[3,28,1],[7,14,1]]);
    const c=[];for(let i=0;i<5;i++)c.push([R()*TW,18+R()*20]);
    wrap(()=>{for(const[x,w]of c)poly('#2b2463',[x-w*1.6,0,x+w*1.6,0,x+w*.6,210,x+w*1.3,H,x-w*1.3,H,x-w*.6,210])});
    for(let i=0;i<7;i++){const x=80+R()*(TW-160),y=250+R()*150;glow(x,y,60+R()*50,i%2?'#5a4ad8':'#3a8ac8',.3);poly('#8f7fff',[x-4,y+10,x,y-12,x+4,y+10])}}},
  {f:.28,q:1,p(R){
    ridge('#221a55',R,74,[[3,22],[8,12,1]],1);ridge('#221a55',R,462,[[2,22],[5,16,1],[12,7,1]]);
    const a=[],b=[],k=[];for(let i=0;i<15;i++)a.push([R()*TW,10+R()*18,70+R()*170]);for(let i=0;i<10;i++)b.push([R()*TW,14+R()*20,40+R()*110]);
    for(let i=0;i<6;i++)k.push([60+R()*(TW-120),430+R()*30,R()<.5?'#49e0d0':'#c06aff']);
    wrap(()=>{for(const[x,w,l]of a)poly('#221a55',[x-w,60,x+w,60,x+w*.2,60+l,x,70+l]);for(const[x,w,l]of b)poly('#221a55',[x-w,480,x+w,480,x,480-l])});
    for(const[x,y,c]of k){glow(x,y-12,54,c,.5);poly(c,[x-9,y,x-3,y-30,x+2,y]);poly(c,[x-1,y,x+7,y-22,x+11,y]);poly('#ffffff',[x-4,y-8,x-3,y-24,x-1,y-8])}}},
  {f:.5,p(R){
    ridge('#150e3a',R,34,[[2,16],[7,10,1]],1);ridge('#150e3a',R,506,[[3,16],[9,7,1]]);
    const a=[],b=[],m=[];for(let i=0;i<9;i++)a.push([R()*TW,16+R()*26,60+R()*150]);for(let i=0;i<7;i++)b.push([R()*TW,20+R()*30,50+R()*90]);
    for(let i=0;i<9;i++)m.push([40+R()*(TW-80),500+R()*14,4+R()*5]);
    wrap(()=>{for(const[x,w,l]of a){poly('#150e3a',[x-w,30,x+w,30,x+w*.15,30+l,x,42+l]);line('#150e3a',2,[x+w*2,20,x+w*2+6,60+l*.4])}
      for(const[x,w,l]of b)poly('#150e3a',[x-w,520,x+w,520,x+w*.1,520-l])});
    for(const[x,y,r]of m){glow(x,y-r,r*5,'#49e0d0',.55);line('#1f7a78',2,[x,y+6,x,y-r]);dome(x,y-r,r*1.5,r,'#7ff6ff')}}}],
 [{f:.07,q:1,p(R){
    ridge('#1a2d5c',R,330,[[1,46],[2,36,1],[5,18,1],[9,7,1]]);ridge('#152750',R,372,[[2,30],[3,24,1],[7,12,1]]);
    g.fillStyle=lin(0,330,0,H,[[0,'#2a6a8a00'],[1,'#2a6a8a66']]);g.fillRect(0,330,TW,H-330)}},
  {f:.2,q:1,p(R){
    const a=[];for(let i=0;i<30;i++)a.push([R()*TW,436+R()*22,110+R()*110,50+R()*36]);
    ridge('#10304a',R,446,[[2,10],[6,5]]);wrap(()=>{for(const[x,b,h,w]of a)pine(x,b,h,w,'#10304a')});
    g.fillStyle=lin(0,380,0,H,[[0,'#1d4a6800'],[1,'#1d4a6877']]);g.fillRect(0,380,TW,H-380)}},
  {f:.4,p(R){
    const a=[];for(let i=0;i<13;i++)a.push([R()*TW,470+R()*22,200+R()*140,80+R()*50,R()<.35,blobs(R,6,150,90)]);
    ridge('#0b2036',R,478,[[2,10],[5,7]]);
    wrap(()=>{for(const[x,b,h,w,rd,bl]of a){if(rd){rr(x-7,b-h*.7,14,h*.7,0,'#0b2036');cloud(x,b-h*.72,bl,'#0b2036','#0b2036')}else pine(x,b,h,w,'#0b2036')}})}},
  {f:.65,p(R){
    const a=[],m=[];for(let i=0;i<6;i++)a.push([100+i*200+R()*90,30+R()*30,blobs(R,6,300,70)]);
    for(let i=0;i<8;i++)m.push([R()*TW,496+R()*10]);
    ridge('#06121f',R,512,[[3,10],[8,6,1]]);
    wrap(()=>{for(const[x,w,bl]of a){poly('#06121f',[x-w*.4,-10,x+w*.4,-10,x+w*.36,380,x+w*.62,H,x-w*.62,H,x-w*.36,380]);
        line('#06121f',w*.2,[x,150,x+w*1.3,96]);line('#06121f',w*.16,[x,230,x-w*1.2,186]);cloud(x,26,bl,'#06121f','#06121f')}});
    for(const[x,y]of m){glow(x,y,26,'#ffd76a',.5);line('#3a3020',2,[x,y+10,x,y]);dome(x,y,6,4.5,'#ffd76a')}}}],
 [{f:.05,q:1,p(R){
    const a=[];for(let i=0;i<16;i++)a.push([R()*TW,440+R()*90,blobs(R,6,240+R()*180,70),i%2]);
    wrap(()=>{for(const[x,y,bl,k]of a)cloud(x,y,bl,k?'#ffd9bc':'#f9bda8',k?'#f2a898':'#e09a94')});
    g.fillStyle=lin(0,430,0,H,[[0,'#ffe2b000'],[1,'#ffe2b0aa']]);g.fillRect(0,430,TW,110)}},
  {f:.16,q:1,p(R){
    const a=[];for(let i=0;i<4;i++)a.push([150+i*300+R()*80,150+R()*190,70+R()*70,R()]);
    wrap(()=>{for(const[x,y,w,k]of a){
      poly('#7565ad',[x-w,y,x+w,y,x+w*.55,y+w*.42,x+w*.2,y+w*.5,x+w*.05,y+w*.95,x-w*.25,y+w*.5,x-w*.6,y+w*.36]);
      rr(x-w,y-7,w*2,10,5,'#9d8fd2');
      if(k<.5){rr(x-w*.3,y-w*.5,w*.16,w*.5,0,'#7565ad');poly('#7565ad',[x-w*.38,y-w*.5,x-w*.06,y-w*.5,x-w*.22,y-w*.8])}
      else{rr(x+w*.2,y-w*.36,5,w*.36,0,'#7565ad');ell(x+w*.2+2,y-w*.42,w*.2,w*.17,'#7565ad')}
      g.globalAlpha=.5;rr(x+w*.5,y+2,4,w*1.3,2,'#ffffff');g.globalAlpha=1}})}},
  {f:.36,p(R){
    const a=[];for(let i=0;i<7;i++)a.push([R()*TW,110+R()*250,blobs(R,5,150+R()*130,50)]);
    wrap(()=>{for(const[x,y,bl]of a)cloud(x,y,bl,'#fff3ea','#e4acbc')})}},
  {f:.6,p(R){
    const a=[];for(let i=0;i<6;i++)a.push([i*200+R()*100,475+R()*60,blobs(R,6,280+R()*120,80)]);
    g.globalAlpha=.93;wrap(()=>{for(const[x,y,bl]of a)cloud(x,y,bl,'#ffffff','#dcbcdc')});g.globalAlpha=1}}]];
const FG=[
 R=>{ridge('#07040f',R,16,[[4,8],[11,6,1]],1);ridge('#07040f',R,528,[[3,7],[9,5,1]]);
   const a=[];for(let i=0;i<9;i++)a.push([R()*TW,12+R()*14,30+R()*50]);wrap(()=>{for(const[x,w,l]of a)poly('#07040f',[x-w,10,x+w,10,x,18+l])})},
 R=>{const a=[],b=[];for(let i=0;i<9;i++)a.push([R()*TW,blobs(R,5,200+R()*120,34)]);for(let i=0;i<26;i++)b.push([R()*TW,20+R()*34,(R()-.5)*24]);
   wrap(()=>{for(const[x,bl]of a)cloud(x,2,bl,'#02060c','#02060c');for(const[x,h,d]of b)poly('#02060c',[x-5,H,x+5,H,x+d,H-h])})},
 null];
function getBG(n,i){
  if(BGC.n!==n){BGC.clear();BGC.n=n}
  let c=BGC.get(i);
  if(!c){c=i=='s'?mk(W,H,()=>paintSky(n),.5):i=='f'?mk(TW,H,()=>FG[n](rng(900+n))):mk(TW,H,()=>LAY[n][i].p(rng(500+n*10+i)),LAY[n][i].q);BGC.set(i,c)}
  return c}
function strip(c,f,cx){let o=md(cx*f,TW);if(retro)o=Math.round(o/RS)*RS;for(let x=-o;x<W;x+=TW)put(c,x,0)}
function storm(){if(scene!='game'||lvlN!=2||!L||zone)return 0;const A=L.arena;return boss.dead?clamp(boss.die/3,0,1):clamp((P.x-(A.x-900))/700,0,1)}
function background(n,cx){
  put(getBG(n,'s'),0,0);
  if(n==1){for(let i=0;i<14;i++){const a=.5+.5*Math.sin(time*(1+hs(i,1)*2)+i*5);g.globalAlpha=a;g.fillStyle='#ffffff';g.fillRect(hs(i,2)*W,hs(i,3)*300,3,3)}g.globalAlpha=1}
  const ls=LAY[n];
  for(let i=0;i<ls.length;i++){
    strip(getBG(n,i),ls[i].f,cx);
    if(n==1&&i==1){g.globalCompositeOperation='lighter';g.globalAlpha=.05+.015*Math.sin(time*.7);const mx=W*.72;
      for(let k=0;k<3;k++)poly('#bcd8ff',[mx-40+k*30,90,mx+10+k*30,90,mx-330+k*150-cx*.02%40,H,mx-480+k*150-cx*.02%40,H]);
      g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  }
}
function roomBack(){
  g.save();g.translate(-camR*.8,0);g.fillStyle=pat('b3',192,()=>paintBody(3));g.fillRect(camR*.8,0,W,H);g.restore();
  g.fillStyle='#0c0714';g.globalAlpha=.66;g.fillRect(0,0,W,H);g.globalAlpha=1;
  const r=L.rooms[zone.k];
  for(let x=r.x+90;x<r.x+r.w;x+=280){const sx=x-camR;if(sx<-60||sx>W+60)continue;
    rr(sx-18,0,36,r.y,0,'#2a1c22');rr(sx-24,r.y-22,48,22,4,'#3a2830');rr(sx-24,0,48,26,4,'#3a2830');rr(sx-10,0,6,r.y,0,'#3a2830');
    const fy=r.y-200,fl=Math.sin(time*13+x)*2;rr(sx-4,fy,8,22,2,'#6a4a2a');
    glow(sx,fy-8,34+fl,'#ff9a3d',.8);poly('#ffb84a',[sx-6,fy,sx+6,fy,sx+fl*.6,fy-20-fl]);poly('#fff0b0',[sx-3,fy,sx+3,fy,sx,fy-10]);
    lit(x,fy-8,210,'#ffc880',1)}
}

/* ---------- земля, площадки ---------- */
const PAL=[{t0:'#a8ffe0',t1:'#5fd0a8',t2:'#3a8a8a'},{t0:'#a8e86a',t1:'#62b846',t2:'#2f7a3a'},{t0:'#d8ffb0',t1:'#8fd86a',t2:'#4fa060'},{t0:'#ffe9a0',t1:'#d9a02a',t2:'#7a5220'}];
function paintBody(n){
  const R=rng(60+n),T=192;
  if(n==1){g.fillStyle='#3b2a1c';g.fillRect(0,0,T,T);
    const a=[];for(let i=0;i<46;i++)a.push([R()*T,R()*T,2+R()*6,R()]);
    for(const dx of[-T,0,T])for(const dy of[-T,0,T])for(const[x,y,r,k]of a){if(k<.2)line('#57402a',2.5,[x+dx,y+dy,x+dx+r*4,y+dy+r*2,x+dx+r*6,y+dy+r*5]);else ell(x+dx,y+dy,r*1.3,r,k<.6?'#4a3624':'#2e2014')}
    return}
  const bw=n==2?64:48,cs=n==0?['#332861','#2c2257','#3a2f6b','#30265c']:n==2?['#a9a3cc','#9d97c2','#b4aed6','#a39dc8']:['#5c4230','#51392a','#664a36','#573e2d'];
  g.fillStyle=n==0?'#231a48':n==2?'#7f79a8':'#3a281e';g.fillRect(0,0,T,T);
  for(let r=0;r<6;r++)for(let i=-1;i<T/bw;i++){const x=i*bw+(r%2)*bw/2,y=r*32,c=cs[R()*4|0];
    for(const dx of[0,T]){rr(x+dx+2,y+2,bw-4,28,n==2?3:8,c);g.globalAlpha=.25;rr(x+dx+4,y+3,bw-8,4,2,'#ffffff');g.globalAlpha=1}
    if(R()<.16){const px=x+8+R()*(bw-16),py=y+8+R()*14;for(const dx of[0,T])ell(px+dx,py,2,2,n==0?'#7f6fe8':n==2?'#ffd76a':'#ffd76a')}}
}
function paintTop(n){
  const T=240,R=rng(77+n),p=PAL[n];
  g.fillStyle=p.t2;g.beginPath();g.moveTo(0,8);g.lineTo(T,8);for(let x=T;x>=0;x-=6)g.lineTo(x,21+Math.sin(x/T*TAU*3)*4+Math.sin(x/T*TAU*8+1)*2.5);g.fill();
  for(let i=0;i<9;i++){const x=10+R()*220;ell(x,23+R()*5,2+R()*2.5,3+R()*3,p.t2)}
  g.fillStyle=p.t1;g.fillRect(0,8,T,6);g.fillStyle=p.t0;g.fillRect(0,8,T,2.5);
  if(n<3)for(let i=0;i<36;i++){const x=3+R()*234,h=3+R()*6;poly(R()<.5?p.t1:p.t0,[x-2,9,x+2,9,x+(R()-.5)*5,9-h])}
  if(n==1||n==2)for(let i=0;i<5;i++){const x=10+R()*220;line(p.t1,1.5,[x,9,x,4]);ell(x,4,2.4,2.4,['#ffffff','#ffd76a','#ff9ad0'][i%3])}
  if(n==0)for(let i=0;i<8;i++)ell(6+R()*228,11+R()*6,1.6,1.6,'#e0fff4');
  if(n==3)for(let i=0;i<T;i+=24)ell(i+12,14,3,3,'#fff6d0');
}
function paintUnder(){
  const T=240,R=rng(91);g.fillStyle=lin(0,0,0,56,[[0,'#7f79a8'],[1,'#4a4478']]);g.beginPath();g.moveTo(0,0);g.lineTo(T,0);
  for(let x=T;x>=0;x-=12){const u=x/T;g.lineTo(x,16+Math.abs(tri(u*5))*26+Math.sin(u*TAU*3)*8)}g.fill();
  for(let i=0;i<8;i++){const x=8+R()*224;line('#5a548a',2,[x,2,x+(R()-.5)*8,14+R()*14])}
}
function tileX(c,x,y,w){for(let o=0;o<w;o+=c.lw){const ww=Math.min(c.lw,w-o);g.drawImage(c,0,0,ww*c.s,c.height,x+o,y,ww,c.lh)}}
function ground(x,y,w,h,n){
  g.fillStyle=pat('b'+n,192,()=>paintBody(n));g.fillRect(x,y+6,w,h-6);
  put1(spr('sh',8,128,()=>{g.fillStyle=lin(0,0,0,128,[[0,'#00000000'],[1,'#000000b0']]);g.fillRect(0,0,8,128)},1),x,y+10,w,Math.min(h-10,250));
  put1(spr('eg',16,8,()=>{g.fillStyle=lin(0,0,16,0,[[0,'#00000090'],[1,'#00000000']]);g.fillRect(0,0,16,8)},1),x,y+6,16,h-6);
  put1(spr('eh',16,8,()=>{g.fillStyle=lin(0,0,16,0,[[1,'#00000090'],[0,'#00000000']]);g.fillRect(0,0,16,8)},1),x+w-16,y+6,16,h-6);
  tileX(spr('t'+n,240,40,()=>paintTop(n)),x,y-8,w);
  if(n==2)tileX(spr('u2',240,56,paintUnder),x,y+h-1,w);
}
function put1(c,x,y,w,h){g.drawImage(c,x,y,w,h)}
function platSpr(n,w){return spr('pl'+n+'_'+w,w,40,()=>{
  const R=rng(w+n*7);
  if(n==0){rr(0,2,w,17,6,'#4a3d85');rr(2,12,w-4,7,4,'#33296a');for(let i=0;i<w/26;i++){const x=10+R()*(w-20),l=6+R()*10;poly(i%2?'#7ff6ff':'#b38aff',[x-3,18,x+3,18,x,18+l])}
    rr(0,0,w,7,3.5,'#5fd0a8');rr(2,0,w-4,2.5,1,'#a8ffe0')}
  else if(n==1){rr(0,3,w,16,8,'#7a5230');for(let i=0;i<w/20;i++){const x=8+R()*(w-24);line('#5a3a20',1.5,[x,8+R()*8,x+8+R()*10,8+R()*8])}
    ell(7,11,5,7,'#c89a5a');ell(7,11,2.5,4,'#a87a40');ell(w-7,11,5,7,'#c89a5a');ell(w-7,11,2.5,4,'#a87a40');
    for(let i=0;i<w/18;i++){const x=12+R()*(w-24);ell(x,3,6+R()*4,3.2,i%2?'#62b846':'#3f8a3a')}line('#3f8a3a',2,[w*.3,16,w*.3-3,30]);line('#3f8a3a',2,[w*.7,16,w*.7+2,26])}
  else if(n==2){g.globalAlpha=.85;for(let i=0;i<5;i++)ell(w*(.15+i*.175),24,w*.13,9+R()*4,'#ffffff');g.globalAlpha=1;
    rr(0,2,w,15,4,'#f0ecff');rr(0,12,w,5,2,'#c4bfe0');rr(4,0,w-8,5,2.5,'#8fd86a');rr(0,7,w,3,1,'#ffd76a')}
  else{rr(0,2,w,16,3,'#5c4230');rr(0,12,w,6,2,'#3a281e');rr(0,0,w,6,3,'#d9a02a');rr(2,0,w-4,2,1,'#ffe9a0');poly('#3a281e',[10,18,26,18,10,34]);poly('#3a281e',[w-10,18,w-26,18,w-10,34])}
})}
function crumbSpr(n){return spr('cr'+n,84,28,()=>{
  const c=[['#5a4f95','#40377a'],['#8a6238','#684624'],['#e8e0f8','#bdb4dc']][n];
  for(let i=0;i<3;i++){rr(i*28+1,0,26,17,4,c[0]);rr(i*28+3,10,22,7,3,c[1]);line(c[1],1.4,[i*28+8,2,i*28+12,8,i*28+9,12])}
  if(n==1){line('#c8b08a',2,[0,4,84,4])}
  for(let i=0;i<4;i++)ell(10+i*21,19,2.5,3,c[1])})}
function spikeSpr(n,w){return spr('sp'+n+'_'+w,w,20,()=>{
  const c=[['#b9aaff','#6a55c8'],['#d8c090','#8a6a3a'],['#fff0b0','#d9a02a']][n],k=Math.round(w/15),s=w/k;
  for(let i=0;i<k;i++){poly(c[1],[i*s,20,i*s+s,20,i*s+s/2,2]);poly(c[0],[i*s+1,20,i*s+s/2,20,i*s+s/2,2])}})}
function decoSpr(n,t){return spr('d'+n+t,60,60,()=>{
  if(n==0){
    if(t==0){poly('#49e0d0',[14,58,22,20,30,58]);poly('#b38aff',[26,58,36,8,44,58]);poly('#7ff6ff',[38,58,46,30,52,58]);poly('#ffffff',[30,50,36,14,34,50]);poly('#d8fff8',[18,52,22,26,22,52])}
    else if(t==1){line('#bfeee0',3,[20,58,20,40]);dome(20,40,11,8,'#7ff6ff');ell(16,36,2,1.5,'#ffffff');line('#bfeee0',2.5,[38,58,39,46]);dome(39,46,8,6,'#9fffe0');line('#bfeee0',2,[48,58,48,52]);dome(48,52,5,4,'#7ff6ff')}
    else{ell(22,52,16,9,'#3a2f6b');ell(40,54,12,7,'#2e2459');ell(18,49,6,3,'#4a3d85')}}
  else if(n==1){
    if(t==0)for(let i=0;i<9;i++){const a=(i-4)*.26;line(i%2?'#3f8a3a':'#62b846',3,[30,58,30+Math.sin(a)*14,48-Math.cos(a)*8,30+Math.sin(a)*30,58-Math.cos(a)*30])}
    else if(t==1){for(const[x,h,c]of[[18,30,'#ffffff'],[30,42,'#ffd76a'],[42,26,'#c9a2ff']]){line('#3f8a3a',2,[x,58,x+2,58-h]);ell(x+2,58-h,5,5,c);ell(x+2,58-h,2,2,'#ffb84a')}}
    else{line('#f0e2c0',6,[30,58,30,42]);dome(30,43,17,13,'#e0503a');ell(22,37,3,2.4,'#fff6e0');ell(34,34,3.6,2.6,'#fff6e0');ell(40,40,2.2,1.8,'#fff6e0');line('#f0e2c0',4,[48,58,48,50]);dome(48,51,8,6,'#e0503a')}}
  else{
    if(t==0)for(let i=0;i<7;i++){const a=(i-3)*.3;line(i%2?'#8fd86a':'#d8ffb0',3,[30,58,30+Math.sin(a)*22,58-Math.cos(a)*22])}
    else if(t==1){rr(20,22,20,36,2,'#e8e4f8');rr(20,22,7,36,0,'#c4bfe0');rr(16,16,28,8,2,'#f6f4ff');poly('#e8e4f8',[20,22,26,12,30,22]);rr(14,52,32,6,2,'#d5d0ea')}
    else{for(const[x,h]of[[16,22],[30,34],[44,18]]){line('#4fa060',2,[x,58,x,58-h]);for(let k=0;k<5;k++)ell(x+Math.cos(k*1.26)*4,58-h+Math.sin(k*1.26)*4,3,3,'#ff9ad0');ell(x,58-h,2,2,'#ffe9a0')}}}
})}
const DLIT=[['#49e0d0','#7ff6ff',null],[null,null,null],[null,null,null]];

/* ---------- погода и передний план ---------- */
function weather(n,s){
  const t=time;
  if(n==0){
    for(let i=0;i<24;i++){const x=md(hs(i,1)*W*3-camR*(.6+hs(i,2)*.6)+Math.sin(t*.5+i)*20,W+40)-20,y=md(hs(i,3)*H-t*(8+hs(i,4)*16),H),c=i%3?'#7ff6ff':'#c9a2ff';
      glow(x,y,5+hs(i,5)*6,c,.35+.3*Math.sin(t*2+i));g.fillStyle='#ffffff';g.fillRect(x-1,y-1,2.5,2.5)}
    g.globalAlpha=.6;for(let i=0;i<5;i++){const x=md(hs(i,6)*1900-camR,W+100)-50,u=md(t*.6+hs(i,7),1);line('#9fe8ff',2,[x,34+u*u*470,x,44+u*u*470])}g.globalAlpha=1}
  else if(n==1){
    for(let i=0;i<9;i++){const x=md(hs(i,1)*W*2-camR*1.1-t*(30+hs(i,2)*30),W+40)-20,y=md(hs(i,3)*H+t*(36+hs(i,4)*30),H+20)-10;ell(x,y,5,2.2,i%2?'#6a9a3a':'#b8a03a',t*2+i)}
    for(let i=0;i<16;i++){const x=md(hs(i,5)*W*2-camR*.9+Math.sin(t*.7+i*2)*40,W+40)-20,y=150+hs(i,6)*290+Math.cos(t*.9+i)*25,a=Math.max(0,Math.sin(t*1.5+i*1.7));
      if(a>.05){glow(x,y,10,'#d8ff7a',a*.9);g.fillStyle='#ffffff';g.fillRect(x-1,y-1,2.5,2.5);lit(x+camR,y,46,'#d8ff7a',a*.5)}}}
  else if(n==2){
    g.globalAlpha=.2;for(let i=0;i<10;i++){const x=md(hs(i,1)*W*2-t*(260+hs(i,2)*200)-camR*1.2,W+240)-120,y=40+hs(i,3)*440;line('#ffffff',1.6,[x,y,x+60+hs(i,4)*70,y])}g.globalAlpha=1;
    for(let i=0;i<8;i++){const x=md(hs(i,5)*W*2-camR*1.1-t*(50+hs(i,6)*40),W+40)-20,y=md(hs(i,7)*H+t*(30+hs(i,8)*20),H+20)-10;ell(x,y,4.5,2.2,i%2?'#ffd0e8':'#ffffff',t*2.4+i)}
    if(s>.05){g.globalAlpha=.55;g.strokeStyle='#bcd0ff';g.lineWidth=1.5;g.beginPath();
      for(let i=0;i<70*s;i++){const x=md(hs(i,9)*W*2-t*240-camR,W+60)-30,y=md(hs(i,10)*H+t*(900+hs(i,11)*300),H+40)-20;g.moveTo(x,y);g.lineTo(x-5,y+17)}
      g.stroke();g.globalAlpha=1}}
  else for(let i=0;i<16;i++){const x=md(hs(i,1)*W*2-camR,W+40)-20,y=md(hs(i,2)*H-t*(10+hs(i,3)*14),H),a=Math.max(0,Math.sin(t*2+i*1.3));
    if(a>.1){g.globalAlpha=a;star(x,y,3.5,'#ffe9a0',t+i);g.globalAlpha=1}}
}
function fgLayer(n,cx){
  if(FG[n])strip(getBG(n,'f'),1.3,cx);
  else{g.globalAlpha=.3;for(let i=0;i<4;i++){const x=md(hs(i,1)*W*2-cx*1.4-time*(20+i*9),W+500)-250;ell(x,60+hs(i,2)*400,170+hs(i,3)*80,18+hs(i,4)*12,'#ffffff')}g.globalAlpha=1}
}

/* ---------- свет: тёмный слой в четверть размера, огни вычитают тьму ---------- */
const AMB=['#62608e','#7a82b0',null,'#8a7868'];
function lighting(n,s){
  let amb=AMB[n];
  if(n==2){if(s<.02){LI.length=0;return}amb='rgb('+(255-150*s|0)+','+(255-140*s|0)+','+(255-100*s|0)+')'}
  const lw=Math.ceil(W/4),lh=H/4;
  if(!lc||lc.width!=lw){lc=document.createElement('canvas');lc.width=lw;lc.height=lh;lx=lc.getContext('2d')}
  const o=g;g=lx;g.setTransform(.25,0,0,.25,0,0);g.globalCompositeOperation='source-over';g.fillStyle=amb;g.fillRect(0,0,W+4,H);g.globalCompositeOperation='lighter';
  for(let i=0;i<LI.length;i+=5){const x=LI[i]-camR,r=LI[i+2];if(x>-r&&x<W+r)glow(x,LI[i+1],r,LI[i+3],LI[i+4])}
  g.globalCompositeOperation='source-over';g=o;LI.length=0;
  g.globalCompositeOperation='multiply';g.imageSmoothingEnabled=true;g.drawImage(lc,0,0,W,H);g.imageSmoothingEnabled=!retro;g.globalCompositeOperation='source-over';
}
