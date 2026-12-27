/* ---------- свой пиксельный шрифт 5×7 для старого экрана ---------- */
const FONT={},AL={A:'А',B:'В',C:'С',E:'Е',H:'Н',K:'К',M:'М',O:'О',P:'Р',T:'Т',X:'Х',Y:'У','—':'-','–':'-','*':'×'};
{const S='АehhvhhhБvgguhhuВuhhuhhuГvggggggД6aaaavhЕvgguggvЁa0vgugvЖlle4ellЗeh161heИhhjlphhЙa4hjlphКhikokihЛ799999hМhrllhhhНhhhvhhhОehhhhheПvhhhhhhРuhhugggСehggghe'+
 'Тv444444Уhhhf1heФ4ellle4Хhha4ahhЦiiiiiv1Чhhhf111ШllllllvЩlllllv1Ъo88e99eЫhhhpllpЬggguhhuЭeh171heЮilltlliЯfhhf59h'+
 '0ehjlphe14c4444e2eh1248v3v2421he426aiv225vgu11he668guhhe7v1248888ehhehhe9ehhf12cZv1248gvVhhhhha4DsihhhisWhhhllla'+
 '.00000cc,0000c48!4444404?eh12404:0cc0cc0+044v440-000v000×0ha4ah0(2488842)8422248/122488g♥0avve40★44veerh←048v840→042v240·0004000%pq248bj«05aka50»0ka5ak0';
 const a=[...S];for(let i=0;i<a.length;i+=8)FONT[a[i]]=a.slice(i+1,i+8).map(c=>parseInt(c,32))}
function pspr(s,k,c){
  const key=k+c+s;let v=TXT.get(key);if(v)return v;if(TXT.size>700)TXT.clear();
  v=document.createElement('canvas');v.width=(s.length*6+1)*k;v.height=8*k;const x=v.getContext('2d');
  for(let p=0;p<2;p++){x.fillStyle=p?c:'#0a0818';const o=p?0:k;
    for(let i=0;i<s.length;i++){const gl=FONT[s[i]];if(!gl)continue;for(let r=0;r<7;r++)for(let q=0;q<5;q++)if(gl[r]>>(4-q)&1)x.fillRect((i*6+q)*k+o,r*k+o,k,k)}}
  TXT.set(key,v);return v}
function text(s,x,y,size,c,al){
  s=''+s;
  if(retro){const k=size>=44?3:size>=30?2:1;let o='';for(const ch of s.toUpperCase())o+=AL[ch]||ch;const v=pspr(o,k,c||'#ffffff');
    const X=Math.round((x-(al||0)*(o.length*6-1)*k*RS)/RS)*RS,Y=Math.round((y+(size-7*k*RS)/2)/RS)*RS;
    g.drawImage(v,X,Y,v.width*RS,v.height*RS);return}
  g.font='bold '+size+'px "Trebuchet MS",Verdana,Arial,sans-serif';g.textBaseline='top';g.textAlign=al==1?'right':al?'center':'left';
  g.fillStyle='#0a0818';g.fillText(s,x+size*.07,y+size*.09);g.fillStyle=c||'#ffffff';g.fillText(s,x,y);
}
function wrapT(s,max){const out=[];let cur='';for(const w of s.split(' ')){if(cur&&(cur+' '+w).length>max){out.push(cur);cur=w}else cur=cur?cur+' '+w:w}if(cur)out.push(cur);return out}
function panel(x,y,w,h){g.globalAlpha=.88;rr(x,y,w,h,14,'#120c26');g.globalAlpha=1;g.strokeStyle='#ffd76a';g.lineWidth=retro?3:2;g.beginPath();g.roundRect(x+1,y+1,w-2,h-2,13);g.stroke()}
function records(x,y,sz,dy){
  if(!save.best.length){text(retro?'пока пусто':'пока пусто — будь первой!',x,y+dy,sz,'#9a92c0',.5);return}
  for(let i=0;i<5;i++){const r=save.best[i];if(!r)break;
    text((i+1)+'. '+String(r.s).padStart(6,'0')+'  ярус '+r.l+(r.w?' ★':''),x,y+i*dy,sz,i==newRec?'#ffd76a':'#d8d0f0',.5)}
}

/* ---------- интерфейс в игре ---------- */
function hud(){
  const mh=maxHp();
  for(let i=0;i<mh;i++)put(uic('h'+(i<P.hp?1:0),28,26,()=>{g.fillStyle=i<P.hp?'#ff4f78':'#3a2a4a';heartPath(14,13,11);g.fill();g.strokeStyle=i<P.hp?'#7a1030':'#1a1028';g.lineWidth=2;g.stroke();if(i<P.hp)ell(9,8,3,2,'#ffd0dc')}),16+i*30,12);
  icon('life',28,57,9);text('×'+lives,44,46,19,'#ffffff');
  put(gemSpr(),96,44);text(gemsN,122,46,19,'#7ff6ff');
  const bits=save.stars>>(lvlN*2)&3;for(let i=0;i<2;i++)star(184+i*24,57,10,bits>>i&1?'#ffd76a':'#3a2a4a',0);
  text(String(score).padStart(6,'0'),W-18,12,26,'#ffe9a0',1);
  if(save.best[0])text('рекорд '+save.best[0].s,W-18,46,15,'#b8b0d8',1);
  for(let i=0;i<spells;i++){const x=34+i*40,y=98,on=i==P.sp;
    g.globalAlpha=.6;ell(x,y,on?17:13,on?17:13,'#120c26');g.globalAlpha=1;
    if(on){g.strokeStyle='#ffd76a';g.lineWidth=retro?3:2;g.beginPath();g.arc(x,y,17,0,TAU);g.stroke();glow(x,y,26,SPELLS[i].c,.6)}
    ell(x,y,on?10:7,on?10:7,SPELLS[i].c);ell(x-3,y-3,on?3.5:2.4,on?3:2,'#ffffff')}
  if(P.shield)icon('shield',34+spells*40,98,10);
  if(P.rapid>0){icon('rapid',34+(spells+(P.shield?1:0))*40,98,11);rr(18+(spells+(P.shield?1:0))*40,114,32*P.rapid/12,4,2,'#ffd76a')}
  if(combo>1){const p=1+Math.max(0,comboT-2.7)*1.2;text('×'+Math.min(combo,8)+' комбо',W/2,76,26*p|0,'#ffd76a',.5);rr(W/2-60,108,120*clamp(comboT/3,0,1),5,2,'#ffd76a')}
  if(boss.awake&&!boss.dead){const bw=Math.min(400,W-470),x=W/2-bw/2,u=boss.hp/boss.max;
    rr(x-4,14,bw+8,22,8,'#120c26');rr(x,18,bw,14,5,'#3a2a4a');rr(x,18,Math.max(8,bw*u),14,5,u<.5?'#ff5a3a':'#ff9a3d');rr(x+2,19,Math.max(4,bw*u-4),4,2,'#ffd9a0');
    text(BOSSN[boss.k],W/2,42,17,'#ffe9a0',.5)}
  if(bannerT>0&&state=='play'&&!zone){g.globalAlpha=clamp(Math.min(bannerT,(3.2-bannerT)*2),0,1);
    text('Ярус '+(lvlN+1),W/2,150,22,'#e8d8ff',.5);text(NAMES[lvlN],W/2,180,48,'#ffd76a',.5);g.globalAlpha=1}
  if(msgT>0&&state=='play'){const ls=wrapT(msg,retro?(W-90)/18|0:64),a=clamp(msgT*2,0,1),y0=bannerT>0?250:136;
    let mw=0;for(const l of ls)mw=Math.max(mw,l.length);const pw=Math.min(W-30,mw*(retro?18:11.5)+50);
    g.globalAlpha=a*.75;rr(W/2-pw/2,y0-9,pw,ls.length*27+16,12,'#120c26');g.globalAlpha=a;
    ls.forEach((l,i)=>text(l,W/2,y0+i*27,20,'#fff6dc',.5));g.globalAlpha=1}
}
function overlays(){
  if(state=='pause'){g.globalAlpha=.5;g.fillStyle='#05040b';g.fillRect(0,0,W,H);g.globalAlpha=1;panel(W/2-250,150,500,236);
    text('Пауза',W/2,168,44,'#ffd76a',.5);
    const r=touch?['Стрелки — ходить, ↑ — прыжок','Звезда — чары, кружки — смена чары','Коснись экрана — продолжить']:['← → ходить · Z или пробел — прыжок','X — чары · C или 1-4 — смена чары','V — старый экран · M — звук · P — дальше'];
    r.forEach((l,i)=>text(l,W/2,236+i*42,retro?18:20,'#e8d8ff',.5))}
  else if(state=='clear'){const t=tally,x=W/2;g.globalAlpha=.55;g.fillStyle='#05040b';g.fillRect(0,0,W,H);g.globalAlpha=1;panel(x-240,74,480,400);
    text('Ярус пройден!',x,90,40,'#ffd76a',.5);
    const mm=(t.time/60|0)+':'+String(t.time%60|0).padStart(2,'0');
    const rows=[['Самоцветы',t.gems+' / '+t.gt],['Враги',t.kills+' / '+t.kt],['Тайники',t.sec+' / 2'],['Время',mm],['За скорость','+'+t.tb],['Счёт',score]];
    rows.forEach((r,i)=>{if(stateT<.4+i*.3)return;const y=152+i*36,c=i==5?'#ffd76a':'#ffffff';text(r[0],x-200,y,22,'#b8b0d8');text(r[1],x+200,y,22,c,1)});
    if(stateT>2.3){text('Новая чара: '+SPELLS[Math.min(3,lvlN+1)].n,x,376,22,SPELLS[Math.min(3,lvlN+1)].c,.5);
      if((time*2|0)%2)text(touch?'Коснись — дальше':'X — дальше',x,422,22,'#ffffff',.5)}}
  else if(state=='over'||state=='end'){const x=W/2,e=state=='end';g.globalAlpha=e?.35:.6;g.fillStyle='#05040b';g.fillRect(0,0,W,H);g.globalAlpha=1;panel(x-250,56,500,430);
    text(e?'Заря взошла!':'Фонарь погас',x,72,44,e?'#ffd76a':'#ff7a9a',.5);
    text(e?'Все три яруса пройдены':'Дошла до яруса '+(lvlN+1),x,132,20,'#e8d8ff',.5);
    text('Счёт: '+score,x,168,30,'#ffffff',.5);
    let c=0;for(let i=0;i<6;i++)c+=save.stars>>i&1;text('Звёзды тайников: '+c+' из 6',x,214,18,'#ffe9a0',.5);
    text(newRec>=0?'Новый рекорд!':'Лучшие походы',x,252,20,newRec>=0?'#ffd76a':'#b8b0d8',.5);records(x,284,19,27);
    if(stateT>1.5&&(time*2|0)%2)text(touch?'Коснись — на заставку':'X — на заставку',x,440,20,'#ffffff',.5)}
}

/* ---------- заставка ---------- */
const cardX=i=>W/2-310+i*215;
function title(){
  const n=sel,cx=time*30;camR=retro?Math.round(cx/RS)*RS:cx;
  background(n,camR);
  g.save();g.translate(-camR,0);
  ground(Math.floor(camR/240)*240-240,470,W+720,90,n);
  for(let i=0;i<6;i++){const wx=Math.floor((camR+W)/420-i)*420+200,k=md(Math.floor(wx/420),3),s=.8+k*.25;g.drawImage(decoSpr(n,k),wx-30*s,470-58*s+3,60*s,60*s);if(DLIT[n][k])lit(wx,455,70,DLIT[n][k],.6)}
  hero({x:camR+W*.14,y:424,vx:200,vy:0,face:1,ground:true,anim:time*9,sp:n,inv:0,castT:0,landT:0,shield:false,rapid:0},470);
  g.restore();
  if(FG[n])fgLayer(n,camR);weather(n,0);lighting(n,0);
  if(retro){text('Зарница',W/2,34,66,'#ffd76a',.5);text('три яруса',W/2,112,34,'#e8d8ff',.5)}
  else put(uic('logo',680,170,()=>{
    glow(340,76,330,'#ff8a3d',.4);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    try{g.letterSpacing='5px'}catch(e){}
    g.font='900 104px Georgia,"Times New Roman",serif';g.strokeStyle='#1c0a34';g.lineWidth=16;g.strokeText('ЗАРНИЦА',340,76);
    g.strokeStyle='#7a2a8a';g.lineWidth=7;g.strokeText('ЗАРНИЦА',340,76);
    g.fillStyle=lin(0,30,0,122,[[0,'#fffbe0'],[.45,'#ffd24a'],[1,'#ff6a3a']]);g.fillText('ЗАРНИЦА',340,76);
    g.font='italic bold 30px Georgia,"Times New Roman",serif';g.strokeStyle='#1c0a34';g.lineWidth=7;g.strokeText('три яруса',340,144);g.fillStyle='#f0e4ff';g.fillText('три яруса',340,144);
    star(60,60,13,'#ffe26a',.2);star(622,40,9,'#ffe26a',.5);star(600,110,6,'#ffffff',.1)}),W/2-340,8+Math.sin(time*1.6)*4);
  const unl=Math.min(2,save.unl|0);
  for(let i=0;i<3;i++){const x=cardX(i),on=i==sel,y=186-(on?6+Math.sin(time*4)*2:0),lock=i>unl;
    put(uic('card'+i,190,88,()=>{g.fillStyle=lin(0,0,0,88,SKY[i]);g.beginPath();g.roundRect(0,0,190,88,12);g.fill();g.globalAlpha=.45;rr(0,0,190,88,12,'#0a0818');g.globalAlpha=1}),x,y);
    if(lock){g.globalAlpha=.6;rr(x,y,190,88,12,'#05040b');g.globalAlpha=1}
    g.strokeStyle=on?'#ffd76a':'#6a5a9a';g.lineWidth=on?4:2;g.beginPath();g.roundRect(x+1,y+1,188,86,11);g.stroke();
    text('Ярус '+(i+1),x+95,y+(retro?1:8),15,'#c8c0e8',.5);text(NAMES[i],x+95,y+(retro?28:29),retro?18:21,lock?'#8a84a8':'#ffffff',.5);
    if(lock)text('закрыт',x+95,y+(retro?57:58),15,'#8a84a8',.5);else for(let k=0;k<2;k++)star(x+83+k*24,y+68,9,save.stars>>(i*2+k)&1?'#ffd76a':'#2a2040',0)}
  if((time*1.6|0)%2)text(touch?'Коснись, чтобы начать':(retro?'Нажми X':'Нажми X или Enter'),W/2,288,22,'#ffffff',.5);
  panel(W/2-190,322,380,172);text('Лучшие походы',W/2,332,18,'#ffd76a',.5);records(W/2,360,retro?18:17,25);
  text(touch?'Найди шесть звёзд в тайниках':'← → ярус · Z прыжок · X чары · V старый экран',W/2,508,15,'#c8c0e8',.5);
  text('v'+VER,W-12,512,14,'#a79fd0',1);
}
function titleTap(p){
  for(let i=0;i<3;i++)if(p[0]>cardX(i)&&p[0]<cardX(i)+190&&p[1]>170&&p[1]<280){
    if(i<=Math.min(2,save.unl|0)){if(sel==i)hit.f=true;else{sel=i;SFX.pick()}}return}
  hit.f=true;
}
function iris(){
  const R=Math.hypot(W,H)*.62+30;let r=-1;
  if(state=='trans')r=R*(1-Math.min(1,stateT/.5));else if(openT<.5)r=R*openT/.5;
  if(r<0)return;
  const gm=scene=='game'&&P,cx=gm?clamp(P.x+13-camR,80,W-80):W/2,cy=gm?clamp(P.y+10,80,H-80):H/2;
  g.fillStyle='#05040b';g.beginPath();g.rect(0,0,W,H);g.arc(cx,cy,Math.max(0,r),0,TAU,true);g.fill();
}
function touchUI(){
  if(!touch)return;
  const play=scene=='game'&&state=='play';
  for(const b of BTN){
    const sm='pvm'.includes(b.k);
    if(!sm&&!play||b.k=='p'&&!(scene=='game'&&(state=='play'||state=='pause'))||b.k=='s'&&spells<2)continue;
    const on=key[b.k],x=b.x,y=b.y,r=b.r;
    g.globalAlpha=on?.45:.2;ell(x,y,r,r,'#ffffff');g.globalAlpha=on?.95:.6;g.strokeStyle='#ffffff';g.lineWidth=retro?3:2;g.beginPath();g.arc(x,y,r-1,0,TAU);g.stroke();
    if(b.k=='l')poly('#ffffff',[x-r*.4,y,x+r*.25,y-r*.4,x+r*.25,y+r*.4]);
    else if(b.k=='r')poly('#ffffff',[x+r*.4,y,x-r*.25,y-r*.4,x-r*.25,y+r*.4]);
    else if(b.k=='j')poly('#ffffff',[x,y-r*.45,x+r*.42,y+r*.05,x+r*.16,y+r*.05,x+r*.16,y+r*.42,x-r*.16,y+r*.42,x-r*.16,y+r*.05,x-r*.42,y+r*.05]);
    else if(b.k=='f'){star(x,y,r*.55,'#ffffff',0);star(x,y,r*.36,SPELLS[P.sp].c,0)}
    else if(b.k=='s'){ell(x-9,y,8,8,SPELLS[P.sp].c);ell(x+11,y,6,6,SPELLS[(P.sp+1)%spells].c);g.strokeStyle='#ffffff';g.beginPath();g.arc(x,y,r*.7,-2.4,-.7);g.stroke()}
    else if(b.k=='p'){rr(x-8,y-9,6,18,1,'#ffffff');rr(x+2,y-9,6,18,1,'#ffffff')}
    else if(b.k=='v'){g.beginPath();g.roundRect(x-11,y-8,22,16,3);g.stroke();rr(x-6,y-3,4,4,0,retro?'#ffd76a':'#ffffff');rr(x+1,y-3,4,4,0,retro?'#ffd76a':'#ffffff')}
    else{poly('#ffffff',[x-10,y-4,x-4,y-4,x+3,y-10,x+3,y+10,x-4,y+4,x-10,y+4]);if(muted)line('#ff7a9a',3,[x-11,y+11,x+11,y-11]);else{g.beginPath();g.arc(x+3,y,8,-.8,.8);g.stroke()}}
    g.globalAlpha=1}
}

/* ---------- старый экран: крупный пиксель, палитра и шахматное смешение ---------- */
let LUT=null,BO=null,ditherOn=true,postN=0,postMs=0;
function post(){
  pg.drawImage(rv,0,0);
  if(!ditherOn)return;
  const t0=performance.now(),w=pv.width,h=pv.height,im=pg.getImageData(0,0,w,h),d=im.data;
  if(!LUT){const lv=[0,56,108,160,208,255];LUT=new Uint8Array(320);for(let i=0;i<320;i++)LUT[i]=lv[Math.round(clamp(i-32,0,255)/51)];
    BO=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(b=>Math.round(((b+.5)/16*51-25.5)*.62)+32)}
  for(let y=0,i=0;y<h;y++){const r=(y&3)<<2;for(let x=0;x<w;x++,i+=4){const o=BO[r|x&3];d[i]=LUT[d[i]+o];d[i+1]=LUT[d[i+1]+o];d[i+2]=LUT[d[i+2]+o]}}
  pg.putImageData(im,0,0);
  postMs+=performance.now()-t0;if(++postN==90){if(postMs/90>7)ditherOn=false;postN=0;postMs=0}
}
function setRetro(v){retro=!!v;if(save.retro!=retro){save.retro=retro;store()}document.body.classList.toggle('retro',retro);flush();fit()}

/* ---------- кадр ---------- */
function draw(){
  if(retro){g=rg;g.setTransform(1/RS,0,0,1/RS,0,0);g.imageSmoothingEnabled=false}else{g=cg;g.setTransform(Q,0,0,Q,0,0);g.imageSmoothingEnabled=true}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';LI.length=0;
  if(scene=='title')title();
  else{
    const n=zone?3:lvlN,s=storm();camR=retro?Math.round(cam/RS)*RS:cam;
    if(zone)roomBack();else{background(lvlN,camR);if(s>0){g.globalAlpha=s*.72;g.fillStyle='#14163a';g.fillRect(0,0,W,H);g.globalAlpha=1}}
    g.save();if(shake>0){const k=retro?RS:1;g.translate(Math.round((Math.random()-.5)*shake*26/k)*k,Math.round((Math.random()-.5)*shake*26/k)*k)}
    g.translate(-camR,0);drawWorld(lvlN);g.restore();
    if(!zone)fgLayer(lvlN,camR);
    weather(n,s);lighting(n,s);
    if(flash>0){g.globalAlpha=Math.min(.7,flash*.6);g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.globalAlpha=1}
    hud();overlays();
  }
  touchUI();iris();
  if(retro)post();
}
let last=0,acc=0,fAvg=16,fN=0;
function frame(t){
  requestAnimationFrame(frame);
  const raw=t-last;last=t;
  if(!Z.hold){acc+=Math.min(.05,raw/1000);let n=0;while(acc>=1/120&&n++<8){update(1/120);for(const k in hit)hit[k]=false;acc-=1/120}music()}
  draw();
  if(raw<200&&!Z.hold){fAvg+=(raw-fAvg)*.05;if(++fN>150&&fAvg>23&&qcap>1&&!retro){qcap-=.5;fN=0;fAvg=16;fit()}}
}
Z.hold=false;Z.step=n=>{for(let i=0;i<n;i++){update(1/120);for(const k in hit)hit[k]=false}};Z.draw=draw;
setRetro(save.retro);
requestAnimationFrame(frame);
