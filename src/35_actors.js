/* ---------- героиня ---------- */
function hero(p,gy){
  const x=p.x+13,y=p.y+46,gold=save.stars==63,sc=SPELLS[p.sp].c,run=p.ground&&Math.abs(p.vx)>40,air=!p.ground,a=p.anim;
  if(gy<9000){const d=clamp(1-(gy-y)/220,.3,1);g.globalAlpha=.32*d;ell(x,gy+2,15*d,4,'#000000');g.globalAlpha=1}
  lit(x+p.face*10,y-34,210,'#fff2d0',1);lit(x+p.face*12,y-46,80,sc,.8);
  const bob=run?Math.abs(Math.sin(a))*2.5:air?0:Math.sin(time*2.6)*.8,sq=p.landT>0?p.landT/.14:0;
  const lift=clamp(p.vy/700,-1,1),sw=Math.sin(time*9)*2,bk=-12-Math.min(10,Math.abs(p.vx)/30);
  const c1=gold?'#e0a82e':'#7a48c8',c2=gold?'#a87410':'#4f2c96';
  g.save();g.translate(x,y);g.scale(p.face*(1+sq*.2),1-sq*.2);if(air)g.scale(.94,1.06);
  if(p.inv>0&&(time*16|0)%2)g.globalAlpha=.4;
  poly(c1,[-7,-32-bob,4,-32-bob,6,-11,bk+sw,-7-lift*12,bk-5-sw,-19-lift*9]);
  poly(c2,[-7,-32-bob,-2,-32-bob,bk-5-sw,-19-lift*9]);
  for(const s of[-1,1]){const q=a+(s>0?0:Math.PI);let fx=s*3,fy=0;
    if(air){fx=s*4-lift*2;fy=lift<0?-6+s*2:-1}else if(run){fx=s*2+Math.sin(q)*8;fy=-Math.max(0,Math.cos(q))*5}
    line('#2a1f4a',4,[s*2.5,-14-bob,fx,fy-3]);rr(fx-3,fy-4,8,4,2,'#6a4226')}
  poly('#2f86d8',[-8,-11-bob,-6,-30-bob,6,-30-bob,9,-11-bob]);rr(-8,-14-bob,17,4,2,'#1f5aa8');rr(-6,-22-bob,12,3,1,'#ffd76a');
  poly('#f0803a',[-7,-38-bob,-3,-42-bob,-4,-30-bob,-10-sw*.5,-23-bob-lift*4,-9,-33-bob]);
  ell(1,-36-bob,8,8,'#ffd9b0');
  poly(c1,[-11,-41-bob,12,-41-bob,5,-47-bob,-2-sw*.6,-61-bob+lift*2,-5,-47-bob]);rr(-11,-43-bob,23,4,2,gold?'#fff6c8':'#ffd76a');
  if(md(time+p.x*.01,3.4)>.12)ell(5,-36-bob,1.6,2.3,'#2a1f4a');ell(3,-32.5-bob,2,1.2,'#ff9a8a');
  const ct=p.castT>0?p.castT/.18:0,hx=8+ct*6,hy=-22-bob-ct*4,lx2=hx+3+ct*6,ly=hy-26;
  line('#8a5a2a',3,[hx-1,hy+10,lx2,ly]);line('#ffd9b0',3.5,[4,-27-bob,hx,hy]);
  rr(lx2-5,ly-11,10,12,3,'#3a2a1a');rr(lx2-2,ly-14,4,3,1,'#3a2a1a');ell(lx2,ly-5,3.4,3.8,sc);
  g.globalAlpha=1;glow(lx2,ly-5,17+Math.sin(time*11)*2+ct*10,sc,.9);
  g.restore();
  if(p.shield){g.strokeStyle='#7fe3ff';g.globalAlpha=.55+.2*Math.sin(time*6);g.lineWidth=2.5;g.beginPath();g.ellipse(x,y-25,25,35,0,0,TAU);g.stroke();g.globalAlpha=.12;ell(x,y-25,25,35,'#7fe3ff');g.globalAlpha=1}
  if(p.rapid>0)for(let i=0;i<2;i++){const q=time*8+i*Math.PI;star(x+Math.cos(q)*22,y-24+Math.sin(q)*28,4,'#ffd76a',time*5)}
}

/* ---------- враги ---------- */
function eyes(x,y,r,d,c){for(const s of[-1,1]){ell(x+s*d,y,r,r,c||'#ffffff');ell(x+s*d+r*.3,y+r*.1,r*.5,r*.5,'#1a1028')}}
const FOE={
  beetle(f,p){g.scale(f.vx,1);
    for(let i=-1;i<2;i++)line('#1a1430',3,[i*8,8,i*8+Math.sin(p*12+i*2)*4,15]);
    dome(0,9,18,18,'#3b4fc0');dome(0,9,18,6,'#2a3590');g.globalAlpha=.5;dome(-3,6,10,11,'#6f84f0');g.globalAlpha=1;
    line('#2a3590',1.5,[0,-9,0,9]);ell(-7,0,2.5,2.5,'#7ff6ff');ell(6,-3,2,2,'#7ff6ff');ell(-2,-5,1.6,1.6,'#7ff6ff');
    ell(15,5,6,6,'#232a6a');ell(17,3,2.2,2.2,'#ffffff');ell(17.6,3,1,1,'#000000');line('#232a6a',2,[19,7,24,5+Math.sin(p*8)*2]);line('#232a6a',2,[19,9,24,12-Math.sin(p*8)*2])},
  shroom(f,p){g.scale(f.vx,1);const b=Math.abs(Math.sin(p*7))*3;
    for(const s of[-1,1])rr(s*6-4,10+(s>0?b:3-b)*.6,8,6,3,'#c8b08a');
    rr(-9,-4-b,18,18,6,'#f0e2c0');dome(0,-3-b,20,16,'#e0503a');rr(-20,-5-b,40,4,2,'#b83a2a');
    ell(-9,-11-b,3.4,2.6,'#fff6e0');ell(3,-14-b,4,3,'#fff6e0');ell(12,-9-b,2.6,2,'#fff6e0');
    ell(2,3-b,2,2.6,'#1a1028');ell(8,3-b,2,2.6,'#1a1028');line('#1a1028',1.6,[0,-1-b,4,0.5-b]);line('#1a1028',1.6,[10,-1-b,6,0.5-b]);line('#8a3a2a',1.6,[3,8-b,7,8-b])},
  imp(f,p){g.scale(f.vx,1);const b=Math.abs(Math.sin(p*8))*6,w=Math.sin(p*22)*6;
    poly('#f2ecff',[-6,-6-b,-22,-16-b-w,-20,-2-b]);poly('#f2ecff',[6,-6-b,20,-18-b-w,20,-3-b]);
    for(const s of[-1,1])line('#3a1f7a',3.5,[s*5,8-b,s*6,15-b*.2]);
    ell(0,-b,14,14,'#7a48c8');ell(0,4-b,9,8,'#b89af0');poly('#3a1f7a',[-9,-10-b,-12,-20-b,-4,-12-b]);poly('#3a1f7a',[9,-10-b,12,-20-b,4,-12-b]);
    eyes(3,-4-b,3.6,5,'#ffe9a0');line('#1a1028',1.6,[0,3-b,7,3-b]);poly('#ffffff',[2,3-b,4,6-b,5,3-b])},
  golem(f,p){g.scale(f.vx,1);const s=Math.sin(p*3)*4;
    rr(-20,26,16,14,4,'#4a4a5a');rr(4,26,16,14,4,'#4a4a5a');
    rr(-36,-12+s,14,34,6,'#5a5a6c');rr(22,-12-s,14,34,6,'#5a5a6c');
    rr(-25,-30,50,60,12,'#6a6a7e');rr(-25,6,50,24,10,'#57576a');rr(-20,-40,40,22,8,'#77778c');
    dome(0,-36,21,9,'#4fae8a');ell(-12,-30,5,3,'#4fae8a');ell(16,-12,6,3,'#4fae8a');
    line('#3a3a48',2,[-10,-4,-2,6,-8,16]);line('#3a3a48',2,[12,10,6,20]);
    glow(2,-28,16,'#ffb84a',.7);rr(-9,-31,7,5,2,'#ffd76a');rr(5,-31,7,5,2,'#ffd76a');rr(-6,-20,14,3,1,'#2a2a36')},
  bat(f,p){const w=Math.sin(p*16);
    for(const s of[-1,1])poly('#4a3570',[s*5,-2,s*24,-12*w-4,s*22,2-6*w,s*15,1-3*w,s*11,7]);
    ell(0,0,8,9,'#33234f');poly('#33234f',[-7,-5,-6,-14,-2,-7]);poly('#33234f',[7,-5,6,-14,2,-7]);
    ell(-3,-1,2,2,'#ff5a5a');ell(3,-1,2,2,'#ff5a5a');poly('#ffffff',[-2,4,-1,7,0,4]);poly('#ffffff',[0,4,1,7,2,4])},
  wisp(f,p){const w=Math.sin(p*9)*3;glow(0,0,34,'#8dffcf',.75);
    poly('#5ee8b0',[-11,2,-6+w,-22,0,-9,6-w,-26,11,2]);ell(0,3,12,12,'#8dffcf');ell(0,5,7,7,'#eafff6');
    ell(-4,2,2,3,'#0a3a2a');ell(4,2,2,3,'#0a3a2a');lit(f.x,f.y,90,'#8dffcf',.8)},
  harpy(f,p){g.scale(f.vx,1);const w=Math.sin(p*13);
    for(const s of[-1,1])poly(s<0?'#c04a8a':'#f08ac0',[s*4,-3,s*26,-10-w*14,s*24,-1-w*8,s*16,2-w*4,s*9,7]);
    poly('#c04a8a',[-8,5,-20,10,-16,2]);ell(0,2,10,11,'#e86aa8');ell(1,6,6,6,'#ffd0e8');ell(5,-9,8,8,'#f08ac0');
    poly('#ffd76a',[11,-10,19,-7,11,-5]);ell(7,-10,2.6,2.6,'#ffffff');ell(7.8,-10,1.2,1.2,'#1a1028');poly('#c04a8a',[1,-15,-2,-23,6,-16]);
    line('#ffd76a',2,[-2,12,-3,17]);line('#ffd76a',2,[3,12,4,17])},
  slime(f,p){const c=[['#4fd0b0','#2a9a8a'],['#8ad84a','#4f9a2a'],['#ff9ad0','#d05a9a']][lvlN],s=f.st==1?1+clamp(-f.vy/1200,-.2,.3):1-Math.max(0,f.sq)*1.4+Math.sin(p*4)*.05;
    dome(0,16,18*(2-s),28*s,c[1]);dome(0,16,15*(2-s),24*s,c[0]);g.globalAlpha=.6;ell(-6,16-17*s,4,2.6,'#ffffff');g.globalAlpha=1;
    ell(-5,16-9*s,2.6,3.4*s,'#1a1028');ell(5,16-9*s,2.6,3.4*s,'#1a1028');rr(-17*(2-s),13,34*(2-s),4,2,c[1])},
  stal(f){if(f.st==1)g.translate(Math.sin(time*70)*2,0);poly('#5a4a9a',[-12,-24,12,-24,0,20]);poly('#8a78d0',[-12,-24,-3,-24,0,20]);poly('#b9aaff',[-9,-24,-6,-24,-3,-4])},
  spider(f,p){g.globalAlpha=.5;line('#ffffff',1,[0,-f.y,0,-8]);g.globalAlpha=1;
    for(const s of[-1,1])for(let i=0;i<4;i++){const w=Math.sin(p*9+i)*2;line('#1a0f28',2,[s*6,-2+i*2,s*(15+i),-11+i*5+w,s*(19+i),3+i*3])}
    ell(0,3,12,11,'#2a1a3a');ell(0,-7,7,6,'#3a2550');poly('#ff5a5a',[-3,2,0,-3,3,2,0,8]);ell(-3,-8,1.8,1.8,'#ff5a5a');ell(3,-8,1.8,1.8,'#ff5a5a')},
  cloud(f,p){const ch=f.st==1&&(time*24|0)%2;
    if(f.st==1)glow(0,10,40,'#fff59a',.5+.4*Math.sin(time*40));
    if(f.st==2){const fy=Math.min(floorAt(f.x,f.y),H+20)-f.y,pts=[0,12];for(let y=40;y<fy;y+=28)pts.push((Math.random()-.5)*20,y);pts.push(0,fy);
      line('#fff59a',9,pts);line('#ffffff',3.5,pts);glow(0,fy,50,'#fff59a',.9);lit(f.x,f.y+fy/2,260,'#fff59a',1);lit(f.x,f.y+fy,160,'#ffffff',1)}
    ell(-14,4,14,11,'#3d3d5c');ell(12,5,15,11,'#3d3d5c');ell(-2,8,20,9,'#3d3d5c');ell(-8,-4,13,11,ch?'#9a9ac8':'#5a5a84');ell(8,-6,14,12,ch?'#9a9ac8':'#5a5a84');ell(0,2,18,9,ch?'#9a9ac8':'#5a5a84');
    ell(-6,2,3,3,'#fff59a');ell(6,2,3,3,'#fff59a');line('#1a1028',2,[-10,-3,-3,0]);line('#1a1028',2,[10,-3,3,0])},
  bud(f,p){const o=Math.max(0,f.sq)*4,s=Math.sin(p*3)*2;
    line('#3f8a3a',4,[0,18,s*.5,4]);poly('#62b846',[0,14,-16,8,-12,16]);poly('#62b846',[0,12,16,5,13,14]);
    ell(s,-6,14,13,'#d04a8a');ell(s-5,-11,3,2.4,'#ff9ad0');ell(s+7,-3,2.4,2,'#ff9ad0');
    ell(s,-12,6+o*4,2+o*5,'#3a0f2a');if(o>.2)poly('#ffffff',[s-4,-13,s-2,-9,s,-13,s+2,-9,s+4,-13]);
    ell(s-6,-3,2,2.4,'#1a1028');ell(s+6,-3,2,2.4,'#1a1028')}
};
function drawFoe(f){
  const D=FO[f.t];
  if(D.f){g.globalAlpha=.3;ell(f.x,f.y0+D.f+2,D.r*.9,4,'#000000');g.globalAlpha=1}
  g.save();g.translate(f.x,f.y);FL=f.hurt>0;FOE[f.t](f,f.p);FL=false;g.restore();g.globalAlpha=1;
  if(f.fr>0&&(f.fr>1||(time*12|0)%2)){const r=D.r+8;g.globalAlpha=.5;rr(f.x-r,f.y-r,r*2,r*2,8,'#9fe8ff');g.globalAlpha=.9;
    line('#ffffff',2,[f.x-r+5,f.y-r+12,f.x-r+12,f.y-r+5]);line('#ffffff',2,[f.x-r+5,f.y-r+22,f.x-r+22,f.y-r+5]);g.globalAlpha=1;lit(f.x,f.y,70,'#7fe3ff',.6)}
}

/* ---------- хозяева ярусов ---------- */
const BOSS=[
 (b,rage)=>{ // Каменный Страж
  const s=Math.max(0,b.sq)/.3,up=b.st==1?-22:Math.sin(b.t*2)*3,ec=rage?'#ff5a3a':'#7ff6ff';
  g.translate(0,58);g.scale(1+s*.14,1-s*.14);g.translate(0,-58);
  rr(-40,34,30,24,8,'#45425a');rr(10,34,30,24,8,'#45425a');
  for(const d of[-1,1]){rr(d*66-17,-14+up,34,40,12,'#5c5873');rr(d*66-17,8+up,34,18,9,'#45425a');line('#3a374c',2,[d*66-8,2+up,d*66+8,2+up])}
  poly('#49e0d0',[-40,-44,-30,-74,-22,-44]);poly('#b38aff',[-14,-48,-2,-84,8,-48]);poly('#7ff6ff',[20,-46,32,-70,40,-44]);
  rr(-58,-50,116,96,28,'#5c5873');rr(-58,4,116,42,24,'#4a465f');rr(-50,-46,100,20,10,'#6d6986');
  dome(0,-40,50,13,'#4fae8a');ell(-34,-36,10,5,'#4fae8a');ell(30,-32,12,5,'#3f9a7a');
  line('#3a374c',2.5,[-40,-8,-26,6,-34,22]);line('#3a374c',2.5,[38,-14,30,4,40,16]);line('#3a374c',2,[-6,24,4,34]);
  if(rage){line('#ff8a3d',3,[-46,10,-30,18,-36,34]);line('#ff8a3d',3,[44,2,34,20,42,34]);line('#ff8a3d',2.5,[-4,-44,4,-30])}
  glow(0,-14,70,ec,.35);rr(-34,-24,22,13,4,'#1a1828');rr(12,-24,22,13,4,'#1a1828');
  const ex=b.face*4;rr(-28+ex,-21,10,7,2,ec);rr(18+ex,-21,10,7,2,ec);
  poly('#1a1828',[-22,8,-12,2,-4,8,4,2,12,8,22,2,22,18,-22,18]);glow(0,14,20,ec,.5);
  star(0,-36,6,ec,b.t)},
 (b,rage)=>{ // Сова Полуночница
  const dive=b.st==2,wind=b.st==1,fl=dive?-.9:wind?.9+Math.sin(b.t*40)*.1:Math.sin(b.t*7)*.75,ec=rage?'#ff5a3a':'#ffd23a';
  if(dive)g.rotate(b.face*.25);
  for(const s of[-1,1]){const tx=s*(dive?78:112),ty=-fl*56-6;
    poly('#3a2c62',[s*30,-18,tx,ty,tx-s*8,ty+26,tx-s*28,ty+34-fl*6,tx-s*50,ty+40-fl*12,s*26,24]);
    poly('#5a4890',[s*30,-18,tx,ty,tx-s*30,ty+10-fl*4,s*30,4]);
    for(let i=0;i<3;i++)line('#2a1f4a',2,[s*(44+i*18),-4-fl*(10+i*10),s*(40+i*18),16-fl*(8+i*9)])}
  line('#ffb84a',4,[-14,44,-16,56]);line('#ffb84a',4,[14,44,16,56]);for(const s of[-1,1])for(let i=-1;i<2;i++)line('#ffb84a',2.5,[s*16,56,s*16+i*5,62]);
  ell(0,6,44,46,'#4a3a78');ell(0,16,29,32,'#8a78c0');for(let r=0;r<3;r++)for(let i=-1;i<2;i++)line('#6a58a8',2,[i*14-5,6+r*13,i*14,11+r*13,i*14+5,6+r*13]);
  ell(0,-24,41,30,'#5a4890');poly('#5a4890',[-34,-38,-42,-66,-16,-48]);poly('#5a4890',[34,-38,42,-66,16,-48]);poly('#3a2c62',[-34,-44,-40,-62,-26,-48]);poly('#3a2c62',[34,-44,40,-62,26,-48]);
  ell(-17,-24,18,18,'#d8c8f0');ell(17,-24,18,18,'#d8c8f0');glow(0,-24,60,ec,.3);
  const a=Math.atan2(P?P.y-b.y:0,P?P.x-b.x:1),px=Math.cos(a)*4,py=Math.sin(a)*4;
  for(const s of[-1,1]){ell(s*17,-24,11,11,ec);ell(s*17+px,-24+py,5,6,'#1a1028');ell(s*17+px-2,-27+py,1.8,1.8,'#ffffff')}
  if(rage||wind){line('#2a1f4a',3.5,[-30,-40,-8,-32]);line('#2a1f4a',3.5,[30,-40,8,-32])}
  poly('#ffb84a',[-6,-16,6,-16,0,-2]);poly('#d98a2a',[0,-16,6,-16,0,-2])},
 (b,rage)=>{ // Грозовой Кит
  g.scale(b.face,1);const tw=Math.sin(b.t*3)*10,ec=rage?'#ff5a3a':'#ffffff';
  poly('#2c335c',[-78,-6,-132,-34+tw,-116,-2+tw,-134,30+tw,-78,10]);
  poly('#2c335c',[10,34,-14,74+tw*.5,24,54]);
  for(let i=0;i<5;i++)ell(-52+i*24,-42+Math.sin(b.t*2+i)*4,22,15,'#565e88');
  ell(0,0,95,52,'#3a4270');
  g.save();g.beginPath();g.ellipse(0,0,95,52,0,0,TAU);g.clip();ell(14,36,96,36,'#93a2dc');for(let i=0;i<6;i++)line('#7484c4',2,[-40+i*22,14,-46+i*22,52]);
  g.globalAlpha=.25;ell(-10,-34,70,18,'#ffffff');g.globalAlpha=1;g.restore();
  for(let i=0;i<5;i++)ell(-48+i*24,-44+Math.sin(b.t*2+i)*4,18,11,rage&&(b.t*10|0)%3==0?'#a8b0e0':'#6a739f');
  line('#1f2444',3,[52,14,90,8]);ell(60,-10,8,8,ec);ell(62,-10,3.6,4.4,'#1a1028');line('#1f2444',3,[50,-22,70,-17]);
  glow(60,-10,30,rage?'#ff5a3a':'#9fb6ff',.5);
  if(b.cd<.45||rage&&Math.random()<.15){const a=Math.random()*TAU,pts=[Math.cos(a)*70,Math.sin(a)*40];for(let i=1;i<5;i++)pts.push(Math.cos(a)*(70+i*14)+(Math.random()-.5)*26,Math.sin(a)*(40+i*12)+(Math.random()-.5)*26);line('#fff59a',2.5,pts)}
 }];
function drawBoss(){
  const b=boss;if(b.done||(!b.awake&&!b.dead&&Math.abs(b.x-P.x)>1400))return;
  const rage=b.hp<b.max/2;
  if(b.k==2)for(const z of b.bolts){
    if(z.t>0){g.globalAlpha=.25+.25*Math.sin(time*50);line('#fff59a',2,[z.x,0,z.x,440]);g.globalAlpha=1;
      g.strokeStyle='#fff59a';g.lineWidth=3;g.beginPath();g.ellipse(z.x,440,30*(1-z.t)+6,6,0,0,TAU);g.stroke()}
    else if(z.t>-.16){const pts=[z.x,0];for(let y=40;y<440;y+=40)pts.push(z.x+(Math.random()-.5)*36,y);pts.push(z.x,440);
      line('#fff59a',14,pts);line('#ffffff',5,pts);glow(z.x,440,80,'#fff59a',1);lit(z.x,220,420,'#ffffff',1)}}
  if(b.k==0){g.globalAlpha=.35;ell(b.x,442,60*clamp(1-(440-58-b.y)/400,.4,1),7,'#000000');g.globalAlpha=1}
  g.save();g.translate(b.x,b.y);
  if(b.dead){g.translate((Math.random()-.5)*10,(Math.random()-.5)*10);g.globalAlpha=clamp(b.die/2,0,1);const s=.6+.4*clamp(b.die/3,0,1);g.scale(s,s)}
  else if(!b.awake)g.translate(0,b.k?Math.sin(time*1.5)*6:0);
  FL=b.hurt>0||b.dead&&(time*20|0)%2==0;BOSS[b.k](b,rage&&!b.dead);FL=false;g.restore();g.globalAlpha=1;
  lit(b.x,b.y,230,['#7ff6ff','#ffd23a','#9fb6ff'][b.k],.7);
}

/* ---------- предметы мира ---------- */
function gemSpr(){return spr('gem',22,26,()=>{poly('#2ab8d8',[11,1,21,10,11,25,1,10]);poly('#7ff6ff',[11,1,21,10,11,13,1,10]);poly('#e0ffff',[11,1,6,10,11,13]);poly('#48d8f0',[11,13,6,10,1,10,11,25])})}
function potSpr(n){return spr('pot'+n,30,36,()=>{const c=[['#9a7be0','#6a4fb0'],['#c0805a','#8a5230'],['#e8d8ff','#b0a0d8'],['#d9a02a','#a87410']][n];
  rr(8,2,14,6,2,c[1]);rr(3,7,24,28,10,c[0]);rr(3,22,24,13,8,c[1]);rr(6,14,18,3,1,'#ffd76a');g.globalAlpha=.4;ell(10,14,3,6,'#ffffff');g.globalAlpha=1})}
function chestSpr(o){return spr('ch'+o,48,44,()=>{
  rr(4,22,40,22,3,'#8a5a2a');rr(4,34,40,10,3,'#684220');rr(8,22,5,22,0,'#d9a02a');rr(35,22,5,22,0,'#d9a02a');
  if(o){poly('#684220',[4,22,44,22,40,4,8,4]);rr(8,4,32,8,3,'#8a5a2a');ell(24,20,13,5,'#ffe9a0');glow(24,18,22,'#ffd76a',.9)}
  else{rr(2,10,44,16,7,'#a86e34');rr(2,20,44,5,2,'#d9a02a');rr(20,18,8,10,2,'#ffd76a');ell(24,23,1.6,2,'#684220');rr(8,10,5,12,0,'#d9a02a');rr(35,10,5,12,0,'#d9a02a')}})}
const DROPC={heart:'#ff7a9a',shield:'#7fe3ff',rapid:'#ffd76a',life:'#b8ffb0',gem:'#7ff6ff'};
function heartPath(x,y,r){g.beginPath();g.moveTo(x,y+r*.9);g.bezierCurveTo(x-r*1.5,y-r*.1,x-r*.7,y-r*1.2,x,y-r*.35);g.bezierCurveTo(x+r*.7,y-r*1.2,x+r*1.5,y-r*.1,x,y+r*.9);g.closePath()}
function icon(k,x,y,r){
  if(k=='heart'){g.fillStyle='#ff4f78';heartPath(x,y,r);g.fill();ell(x-r*.35,y-r*.35,r*.2,r*.14,'#ffd0dc')}
  else if(k=='shield'){poly('#2a8ac8',[x-r*.8,y-r*.8,x+r*.8,y-r*.8,x+r*.8,y+r*.1,x,y+r,x-r*.8,y+r*.1]);poly('#7fe3ff',[x-r*.5,y-r*.5,x,y-r*.5,x,y+r*.6,x-r*.5,y]);}
  else if(k=='rapid'){poly('#ffd76a',[x+r*.2,y-r,x-r*.6,y+r*.15,x-r*.05,y+r*.15,x-r*.25,y+r,x+r*.6,y-r*.2,x+r*.05,y-r*.2])}
  else if(k=='life'){poly('#7a48c8',[x-r,y+r*.5,x+r,y+r*.5,x+r*.4,y,x-r*.1,y-r,x-r*.4,y]);rr(x-r,y+r*.3,r*2,r*.36,1,'#ffd76a')}
}
function drawShot(s){
  g.save();g.translate(s.x,s.y);
  if(s.k==0){glow(0,0,20,s.c,.9);star(0,0,9,'#ffffff',time*14);star(0,0,6,s.c,time*14)}
  else if(s.k==1){glow(0,0,28,'#ff8a3d',.9);g.rotate(Math.atan2(s.vy,s.vx));poly('#ff6a3d',[9,0,0,-8,-22,0,0,8]);ell(0,0,9,9,'#ff8a3d');ell(2,0,5,5,'#ffe9a0')}
  else if(s.k==2){glow(0,0,20,s.c,.8);g.rotate(Math.atan2(s.vy,s.vx));poly('#7fe3ff',[14,0,0,-6,-12,0,0,6]);poly('#ffffff',[14,0,0,-6,-4,0])}
  else{glow(0,0,22,s.c,.7);g.rotate(time*18);g.strokeStyle='#b8ffb0';g.lineWidth=3.5;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,5+i*4,i*2.1,i*2.1+2.4);g.stroke()}}
  g.restore();lit(s.x,s.y,90,s.c,.9);
}
function drawEshot(s){
  g.save();g.translate(s.x,s.y);
  if(s.k=='shard'){g.rotate(time*7+s.x*.01);poly('#6a55a8',[-9,-6,2,-11,10,-2,6,9,-7,8]);poly('#b38aff',[-9,-6,2,-11,0,0,-7,8])}
  else if(s.k=='wave'){const d=Math.sign(s.vx);glow(0,6,34,s.c,.8);poly(s.c,[-d*14,14,d*10,14,d*16,-6,d*6,-22,d*2,-4]);poly('#ffffff',[-d*6,14,d*8,14,d*10,-4])}
  else if(s.k=='feather'){g.rotate(Math.atan2(s.vy,s.vx));poly('#e8d8ff',[14,0,2,-6,-14,-3,-14,3,2,6]);line('#8a78c0',1.5,[-14,0,12,0])}
  else if(s.k=='seed'){ell(0,0,8,8,'#7ab83a');ell(-2,-2,3.5,3.5,'#d8ff7a');poly('#3f8a3a',[4,-5,10,-11,8,-3])}
  else{glow(0,0,20,s.c,.9);ell(0,0,8,8,s.c);ell(-1.5,-1.5,4,4,'#ffffff')}
  g.restore();if(s.k!='shard'&&s.k!='seed')lit(s.x,s.y,70,s.c,.7);
}
function drawParts(){
  for(const p of parts){
    if(p.k==1){const u=1-p.t/p.T;g.globalAlpha=1-u;g.strokeStyle=p.c;g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,p.r*u+2,0,TAU);g.stroke()}
    else if(p.k==2){g.globalAlpha=Math.min(1,p.t*3);const a=p.a+p.t*9,c=Math.cos(a)*p.r,s=Math.sin(a)*p.r;poly(p.c,[p.x+c,p.y+s,p.x-s,p.y+c,p.x-c*.6,p.y-s*.6])}
    else if(p.k==3){g.globalAlpha=.4*p.t/p.T;ell(p.x,p.y,p.r*(1.6-p.t/p.T),p.r*(1.6-p.t/p.T),p.c)}
    else{g.globalAlpha=Math.min(1,p.t*3);g.fillStyle=p.c;g.fillRect(p.x-p.r/2,p.y-p.r/2,p.r,p.r)}
  }
  g.globalAlpha=1;
}
function drawGround(n){
  for(const s of L.solids){
    if(s.x+s.w<camR-30||s.x>camR+W+30)continue;
    const m=s.x>=L.len?3:n;
    if(s.plat)put(platSpr(m,s.w),s.x,s.y-2);else ground(s.x,s.y,s.w,s.h,s.wall?3:m);
  }
  for(const m of L.movers){if(m.x+m.w<camR||m.x>camR+W)continue;
    glow(m.x+55,m.y+24,30,'#ffd76a',.5+.2*Math.sin(time*5));
    put(spr('mv',110,24,()=>{rr(0,0,110,20,9,'#5a5a8a');rr(0,10,110,10,7,'#42426e');rr(3,0,104,5,2.5,'#8f8fc0');ell(55,10,7,5,'#ffd76a');poly('#ffd76a',[26,10,36,5,36,15]);poly('#ffd76a',[84,10,74,5,74,15])}),m.x,m.y);
    lit(m.x+55,m.y+16,80,'#ffd76a',.6)}
  for(const c of L.crumb){if(c.x+c.w<camR||c.x>camR+W||c.y>H+30)continue;
    if(c.st==2)g.globalAlpha=clamp(1-(c.y-c.y0)/200,0,1);
    put(crumbSpr(n),c.x+(c.st==1?Math.sin(time*70+c.x)*1.6:0),c.y);g.globalAlpha=1}
  for(const s of L.spikes)if(s.x+s.w>camR&&s.x<camR+W)put(spikeSpr(n,s.w),s.x,s.y-4);
}
function drawWorld(n){
  const x0=camR-80,x1=camR+W+80,vis=o=>o.x>x0&&o.x<x1;
  if(n==0&&!zone)tileX(spr('ceil',240,60,()=>{const R=rng(5);g.fillStyle='#1a1238';g.fillRect(0,0,240,20);
    g.fillStyle='#1a1238';g.beginPath();g.moveTo(0,18);for(let x=0;x<=240;x+=8)g.lineTo(x,24+Math.abs(tri(x/240*5))*10+Math.sin(x/240*TAU*2)*4);g.lineTo(240,18);g.fill();
    for(let i=0;i<7;i++){const x=12+R()*216,w=5+R()*7,l=14+R()*22;poly('#1a1238',[x-w,22,x+w,22,x,26+l]);poly('#2c2257',[x-w,22,x-w*.3,22,x,26+l])}
    g.fillStyle='#2c2257';g.fillRect(0,17,240,2.5)}),Math.floor(camR/240)*240,0,W+480);
  /* позади земли */
  if(L.exit&&vis(L.exit)){const e=L.exit,py=e.y-52;glow(e.x,py,90,'#b38aff',.6);
    for(let i=0;i<3;i++){g.strokeStyle=['#ffd76a','#b38aff','#7ff6ff'][i];g.lineWidth=5-i;g.globalAlpha=.9;g.beginPath();g.ellipse(e.x,py,30-i*7+Math.sin(time*3+i)*2,50-i*10,0,time*(2+i),time*(2+i)+4.6);g.stroke()}
    g.globalAlpha=1;ell(e.x,py,14,30,'#fff6dc');glow(e.x,py,44,'#ffffff',.8);lit(e.x,py,260,'#e8d8ff',1)}
  for(const z of L.seals)if(vis(z)){
    rr(z.x-32,z.y-76,64,76,[30,30,0,0],'#3a374c');rr(z.x-25,z.y-68,50,68,[24,24,0,0],'#0c0714');
    if(z.open){glow(z.x,z.y-34,46+Math.sin(time*4)*5,'#b38aff',.8);for(let i=0;i<4;i++){const a=time*2+i*1.6;star(z.x+Math.cos(a)*12,z.y-34+Math.sin(a)*24,3.5,'#ffd76a',a)}lit(z.x,z.y-34,150,'#c9a2ff',1)}
    else{FL=z.hurt>0;rr(z.x-25,z.y-68,50,68,[24,24,0,0],'#6d6986');rr(z.x-25,z.y-24,50,24,0,'#5c5873');FL=false;
      const a=.6+.4*Math.sin(time*3);glow(z.x,z.y-38,30,'#ffd76a',a*.7);star(z.x,z.y-38,11,'#ffd76a',0);star(z.x,z.y-38,5,'#fff6dc',0);
      if(z.hp<3)line('#1a1828',2.5,[z.x-18,z.y-60,z.x-6,z.y-44,z.x-14,z.y-26]);if(z.hp<2)line('#1a1828',2.5,[z.x+16,z.y-56,z.x+4,z.y-30,z.x+12,z.y-8]);
      lit(z.x,z.y-38,90,'#ffd76a',.6)}}
  for(const r of L.rooms){const d=r.door;if(!vis(d))continue;
    rr(d.x-28,d.y-78,56,78,[26,26,0,0],'#7a5220');rr(d.x-21,d.y-70,42,70,[20,20,0,0],'#fff0b0');glow(d.x,d.y-36,70,'#ffe9a0',.8+.15*Math.sin(time*4));
    poly('#d9a02a',[d.x-8,d.y-44,d.x+2,d.y-44,d.x+2,d.y-52,d.x+14,d.y-38,d.x+2,d.y-24,d.x+2,d.y-32,d.x-8,d.y-32]);lit(d.x,d.y-40,220,'#fff0c0',1);
    const s=r.star;if(!s.got){const sy=s.y+Math.sin(time*2.5)*6;glow(s.x,sy,60,'#ffd76a',.8);star(s.x,sy,24,'#d9a02a',Math.sin(time*2)*.3);star(s.x,sy-1,19,'#ffe26a',Math.sin(time*2)*.3);star(s.x-3,sy-4,7,'#fff6dc',0);lit(s.x,sy,200,'#ffe9a0',1)}}
  for(const c of L.checks)if(vis(c)){
    rr(c.x-4,c.y-64,8,64,2,'#3a2a1a');rr(c.x-10,c.y-6,20,6,2,'#3a2a1a');line('#3a2a1a',3,[c.x,c.y-62,c.x+16,c.y-70,c.x+16,c.y-64]);
    rr(c.x+8,c.y-64,16,20,4,'#2a1f14');rr(c.x+11,c.y-61,10,14,3,c.lit?'#fff0b0':'#4a4458');
    if(c.lit){const f=Math.sin(time*12+c.x)*2;glow(c.x+16,c.y-54,36+f,'#ffb84a',.9);poly('#ff9a3d',[c.x+12,c.y-48,c.x+20,c.y-48,c.x+16+f*.4,c.y-60-f]);lit(c.x+16,c.y-54,230,'#ffd9a0',1)}}
  for(const d of L.deco)if(vis(d)){const c=decoSpr(n,d.t);g.drawImage(c,d.x-30*d.s,d.y-58*d.s+3,60*d.s,60*d.s);const lc2=DLIT[n][d.t];if(lc2)lit(d.x,d.y-20*d.s,80*d.s,lc2,.55+.15*Math.sin(time*2+d.p))}
  for(const q of L.pots)if(!q.dead&&vis(q))put(potSpr(q.x>L.len?3:n),q.x-15,q.y-35);
  for(const c of L.chests)if(vis(c)){put(chestSpr(c.open?1:0),c.x-24,c.y-43);if(!c.open&&Math.sin(time*3+c.x)>.6)star(c.x+14,c.y-36,4,'#fff6dc',time)}
  for(const p of L.pads)if(vis(p)){const s=p.t>0?1+Math.sin(p.t/.35*Math.PI)*.5:1;
    line('#f0e2c0',8,[p.x,p.y,p.x,p.y-8*s]);dome(p.x,p.y-8*s,24,13*s,'#ff5a7a');rr(p.x-24,p.y-10*s,48,4,2,'#d03a5a');ell(p.x-10,p.y-14*s,4,3,'#ffffff');ell(p.x+8,p.y-16*s,3,2.4,'#ffffff');
    poly('#ffffff',[p.x-6,p.y-34-Math.sin(time*5)*3,p.x+6,p.y-34-Math.sin(time*5)*3,p.x,p.y-44-Math.sin(time*5)*3])}
  drawGround(n);
  /* поверх земли */
  const gs=gemSpr();
  for(const q of L.gems)if(!q.got&&vis(q)){const y=q.y+Math.sin(time*3+q.p)*4;put(gs,q.x-11,y-13);lit(q.x,y,30,'#7ff6ff',.6);
    if(Math.sin(time*2.2+q.p*3)>.93)star(q.x+5,y-7,5,'#ffffff',0)}
  for(const it of L.items)if(!it.got&&vis(it)){const c=SPELLS[it.spell].c,y=it.y+Math.sin(time*3)*6;
    glow(it.x,y,54+Math.sin(time*5)*6,c,.9);ell(it.x,y,15,15,c);ell(it.x-4,y-5,6,5,'#ffffff');
    for(let i=0;i<3;i++){const a=time*3+i*2.1;ell(it.x+Math.cos(a)*24,y+Math.sin(a)*10,2.5,2.5,'#ffffff')}lit(it.x,y,180,c,1)}
  for(const d of drops){if(d.t<2.5&&(time*10|0)%2)continue;
    if(d.k=='gem')put(gs,d.x-11,d.y-13);else{glow(d.x,d.y,22,DROPC[d.k],.7);icon(d.k,d.x,d.y+Math.sin(time*5+d.x)*2,10)}lit(d.x,d.y,44,DROPC[d.k],.6)}
  for(const f of L.foes)if(!f.dead&&f.x>x0-60&&f.x<x1+60)drawFoe(f);
  drawBoss();
  if(state!='over')hero(P,floorAt(P.x+13,P.y+40));
  for(const s of shots)drawShot(s);
  for(const s of eshots)drawEshot(s);
  drawParts();
  for(const f of floats){g.globalAlpha=Math.min(1,f.t*2);text(f.txt,f.x,f.y,17,f.c,.5);g.globalAlpha=1}
}
