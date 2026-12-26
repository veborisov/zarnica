/* ---------- чары, враги ---------- */
const SPELLS=[
 {n:'Искра', c:'#ffd76a',cd:.28,dmg:1},
 {n:'Пламя', c:'#ff6a3d',cd:.55,dmg:3},
 {n:'Стужа', c:'#7fe3ff',cd:.5, dmg:1},
 {n:'Вихрь', c:'#b8ffb0',cd:.42,dmg:1}
];
const SPELLTIP=['','Пламя летит дугой и взрывается','Стужа замораживает: на ледышку можно встать','Вихрь пробивает насквозь. Теперь есть двойной прыжок'];
const NAMES=['Глубины','Ночной лес','Поднебесье'],BOSSN=['Каменный Страж','Сова Полуночница','Грозовой Кит'];
const BOSSEND=['Страж рассыпался!','Сова улетела прочь!','Гроза развеяна!'];
const FO={beetle:{hp:2,r:17,f:30},shroom:{hp:2,r:17,f:30},imp:{hp:2,r:16,f:30},golem:{hp:5,r:30,f:40},
 bat:{hp:1,r:15},wisp:{hp:2,r:15},harpy:{hp:2,r:16},slime:{hp:2,r:16},stal:{hp:1,r:13},spider:{hp:2,r:15},cloud:{hp:3,r:22},bud:{hp:2,r:17}};

/* ---------- уровни ---------- */
function build(n){
  const R=rng(1234+n*999),L={n,solids:[],movers:[],crumb:[],foes:[],gems:[],spikes:[],checks:[],deco:[],items:[],pads:[],pots:[],chests:[],seals:[],holes:[],rooms:[],exit:null,t:0,st:{gems:0,kills:0,secrets:0}};
  let x=0,y=440,id=0,pitN=0,stairN=0;
  const sol=o=>{o.id=++id;L.solids.push(o);return o};
  const ground=(w,gy,h)=>{const yy=gy===undefined?y:gy;sol({x,y:yy,w,h:h||(n==2?56:620-yy)});
    for(let i=30;i<w-20;i+=50+R()*90)L.deco.push({x:x+i,y:yy,s:.6+R()*.8,t:R()*3|0,p:R()*7});x+=w};
  const plat=(px,py,w)=>sol({x:px,y:py,w,h:22,plat:1});
  const foe=(t,fx,fy,o)=>{const f={t,x:fx,y:fy,x0:fx,y0:fy,vx:R()<.5?-1:1,vy:0,hp:FO[t].hp,fr:0,cd:1+R()*2,p:R()*7,hurt:0,dead:false,st:0,sq:0};if(o)Object.assign(f,o);L.foes.push(f);return f};
  const gem=(gx,gy)=>L.gems.push({x:gx,y:gy,got:false,p:R()*7});
  const pot=(px,py)=>L.pots.push({x:px,y:py,dead:false,p:R()*7});
  const chest=(cx,cy,b)=>L.chests.push({x:cx,y:cy,open:false,b});
  const slime=(a,b,gy)=>foe('slime',(a+b)/2,gy-16,{xa:a,xb:b,gy:gy-16});
  const walker=['beetle','shroom','imp'][n],flyer=['bat','wisp','harpy'][n];
  ground(560);pot(300,y);pot(340,y);
  const segs=14+n*2,order=[0,1,4,2,5,3,6];
  for(let i=0;i<segs;i++){
    if(i==(segs>>1)){L.checks.push({x:x+90,y,lit:false});ground(280)}
    const kind=order[(i+n*2)%7],s=x;
    if(kind==0){ // яма; вторая яма яруса — ложная, в ней тайник
      const gap=100+R()*40|0;pitN++;gem(x+gap/2,y-110);
      if(pitN==2){L.holes.push({x0:x,x1:x+gap,room:1,by:y-50});for(let k=0;k<3;k++)gem(x+gap/2,y+12+k*40)}
      x+=gap;const a=x;ground(340+R()*120|0);foe(walker,a+230,y-30);
      if(i%2==0)slime(a+30,a+170,y);
      pot(a+70,y);
    }else if(kind==1){ // ступени; на первых стоит запечатанная дверь
      stairN++;ground(540);plat(s+90,y-90,120);plat(s+270,y-180,140);
      gem(s+150,y-130);gem(s+320,y-225);foe(walker,s+430,y-30);
      if(n>0)foe(flyer,s+250,y-300);
      if(stairN==1)L.seals.push({x:s+388,y:y-180,hp:3,room:0,open:false,hurt:0});
      else chest(s+380,y-180,stairN%2?'shield':'rapid');
      if(n==1)foe('spider',s+490,110,{gy:y-40});
    }else if(kind==4){ // уступ
      y+=y>400?-70:70;ground(460);foe(walker,s+270,y-30);foe(flyer,s+370,y-190);gem(s+200,y-60);gem(s+240,y-60);
      if(n==2)foe('cloud',s+180,150);
      pot(s+410,y);
    }else if(kind==2){ // шипы
      ground(500);L.spikes.push({x:s+190,y:y-16,w:90,h:16});gem(s+235,y-130);foe(flyer,s+380,y-170);
      if(n==0){foe('stal',s+120,34);foe('stal',s+330,34)}
      if(n==1)foe('bud',s+450,y-18);
      if(n==2)slime(s+320,s+470,y);
      pot(s+60,y);
    }else if(kind==5){ // пружина и высокий уступ
      ground(250);L.pads.push({x:s+200,y,t:0});
      const hy=y-150;ground(300,hy,n==2?206:0);
      gem(s+310,hy-50);gem(s+400,hy-85);gem(s+490,hy-50);pot(s+455,hy);
      foe(flyer,s+400,hy-(n?175:150));
      ground(260);if(n>0)foe('bud',x-70,y-18);else slime(x-230,x-40,y);
    }else if(kind==3){ // пропасть с движущейся площадкой
      const gap=360;L.movers.push({id:++id,x:x+40,y:y-10,w:110,h:20,x0:x+40,x1:x+gap-150,dx:0,p:R()*7,plat:1,mv:1});
      for(let k=1;k<4;k++)gem(x+k*90,y-90-(k==2?30:0));
      x+=gap;const a=x;ground(320);foe(n?'golem':walker,a+220,y-(n?40:30));
    }else{ // осыпающийся мост
      for(let k=0;k<5;k++)L.crumb.push({id:++id,x:x+k*84,y,w:84,h:18,plat:1,st:0,t:0,y0:y,vy:0,off:false});
      for(let k=0;k<4;k++)gem(x+60+k*100,y-70-(k%2)*30);
      foe(flyer,x+210,y-210);
      x+=420;const a=x;ground(320);foe(walker,a+200,y-30);pot(a+60,y);
      if(n==2)foe('cloud',a+120,150);
    }
  }
  /* фонарь перед ареной и сама арена хозяина яруса */
  L.checks.push({x:x+120,y,lit:false});ground(300);chest(x-90,y,'heart');
  y=440;x+=110;const a=x;ground(1300);
  L.arena={x:a,w:1300};plat(a+200,y-100,130);plat(a+585,y-180,140);plat(a+970,y-100,130);
  L.len=x;
  /* тайники лежат далеко за краем яруса */
  for(let k=0;k<2;k++){
    const rx=x+1600+k*2600,rw=1300,ry=440;
    sol({x:rx-600,y:-300,w:600,h:1100,wall:1});sol({x:rx+rw,y:-300,w:600,h:1100,wall:1});
    sol({x:rx,y:ry,w:rw,h:180,room:1});
    plat(rx+250,ry-95,130);plat(rx+470,ry-185,150);plat(rx+710,ry-95,130);
    for(let i=0;i<4;i++)gem(rx+130+i*34,ry-36);
    for(const[px,py]of[[315,135],[545,225],[775,135]])for(let i=-1;i<2;i++)gem(rx+px+i*34,ry-py-(i?0:14));
    for(let i=0;i<6;i++)gem(rx+880+i*36,ry-36-Math.sin(i/5*Math.PI)*60);
    chest(rx+1110,ry,k?'life':'heart');
    L.rooms.push({k,x:rx,w:rw,y:ry,star:{x:rx+545,y:ry-292,got:false},door:{x:rx+rw-70,y:ry},back:null,seen:false});
  }
  L.all=L.solids.concat(L.movers,L.crumb);
  L.tot={gems:L.gems.length,foes:L.foes.filter(f=>f.t!='stal').length};
  return L;
}

/* ---------- состояние ---------- */
let scene='title',state='title',lvlN=0,L=null,P=null,shots=[],eshots=[],parts=[],drops=[],floats=[],boss=null,zone=null,cam=0,time=0,
 score=0,lives=5,spells=1,msg='',msgT=0,shake=0,stateT=0,combo=0,comboT=0,gemsN=0,deathN=0,hurtN=0,roomN=0,flash=0,openT=9,bannerT=0,
 sel=Math.min(2,save.unl|0),newRec=-1,won=false,transCb=null,tally=null;
const maxHp=()=>save.stars==63?4:3;
function newPlayer(x,y){return{x,y,w:26,h:46,vx:0,vy:0,face:1,ground:false,coyote:0,buf:0,air:0,hp:maxHp(),inv:0,cd:0,sp:0,anim:0,on:null,kb:0,castT:0,landT:0,rapid:0,shield:false,nocut:false}}
function say(t,d){msg=t;msgT=d||2.5}
function mkBoss(n){const A=L.arena,hp=[30,46,60][n];return{k:n,x:A.x+A.w-320,y:n?190:440-58,hp,max:hp,t:0,cd:1.6,hurt:0,awake:false,dead:false,done:false,die:0,face:-1,n:0,st:0,vx:0,vy:0,rx:[64,62,95][n],ry:[58,50,55][n],bolts:[],sq:0,u:0,ax:0,ay:0,bx:0,by:0,ex:0}}
function load(n){
  lvlN=n;L=build(n);shots=[];eshots=[];parts=[];drops=[];floats=[];zone=null;cam=0;combo=0;comboT=0;
  boss=mkBoss(n);
  if(n==2&&spells<4)L.items.push({x:330,y:380,spell:3,got:false}); // в небе Вихрь выдаётся в начале
  P=newPlayer(80,390);P.sp=spells-1;L.respawn={x:80,y:390};
  scene='game';state='play';stateT=0;openT=0;bannerT=3.2;msgT=0;SPR.clear();
}
function start(n){n=n||0;score=0;lives=5;spells=n+1;gemsN=0;won=false;newRec=-1;load(n)}
function go(cb){state='trans';stateT=0;transCb=cb}

/* ---------- частицы и всплывающие надписи ---------- */
function part(o){if(parts.length<420)parts.push(o)}
function burst(x,y,c,n,sp){for(let i=0;i<n;i++){const a=Math.random()*7,v=Math.random()*(sp||200);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:.4+Math.random()*.5,c,r:1.5+Math.random()*3,k:0,gv:300})}}
function ring(x,y,c,r){part({x,y,vx:0,vy:0,t:.35,T:.35,c,r:r||40,k:1,gv:0})}
function shards(x,y,c,n){for(let i=0;i<n;i++)part({x,y,vx:(Math.random()-.5)*320,vy:-100-Math.random()*280,t:.7+Math.random()*.4,c,r:3+Math.random()*4,k:2,gv:1100,a:Math.random()*7})}
function smoke(x,y,n){for(let i=0;i<n;i++)part({x:x+(Math.random()-.5)*30,y:y+(Math.random()-.5)*20,vx:(Math.random()-.5)*50,vy:-20-Math.random()*50,t:.6+Math.random()*.5,T:1.1,c:'#8a8498',r:6+Math.random()*9,k:3,gv:-40})}
function pop(x,y,txt,c){floats.push({x,y,t:1.1,txt,c:c||'#fff'})}
function keep(a,fn){let j=0;for(let i=0;i<a.length;i++)if(fn(a[i]))a[j++]=a[i];a.length=j}
function updParts(dt){
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.gv*dt;p.t-=dt}keep(parts,p=>p.t>0);
  for(const f of floats){f.t-=dt;f.y-=40*dt}keep(floats,f=>f.t>0);
}

/* ---------- физика ---------- */
const over=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function solidsAll(){let a=L.all;for(const f of L.foes)if(!f.dead&&f.fr>0&&f.t!='stal'){if(a===L.all)a=L.all.slice();a.push({x:f.x-22,y:f.y-20,w:44,h:44,plat:1,foe:f})}return a}
function move(o,dt,solids){
  o.x+=o.vx*dt;
  for(const s of solids)if(!s.plat&&over(o,s)){o.x=o.x+o.w/2<s.x+s.w/2?s.x-o.w:s.x+s.w;o.vx=0}
  const prev=o.y+o.h;o.y+=o.vy*dt;o.ground=false;o.on=null;
  for(const s of solids){
    if(s.off||!over(o,s))continue;
    if(o.vy>=0&&prev<=s.y+10){o.y=s.y-o.h;o.vy=0;o.ground=true;o.on=s}
    else if(!s.plat&&o.vy<0){o.y=s.y+s.h;o.vy=0}
  }
}
function floorAt(x,y){let m=9999;for(const s of L.solids)if(x>s.x&&x<s.x+s.w&&s.y>=y-10&&s.y<m)m=s.y;return m}
function hitSolid(x,y){for(const o of L.solids)if(!o.plat&&x>o.x&&x<o.x+o.w&&y>o.y&&y<o.y+o.h)return true;return false}
function damage(from){
  if(P.inv>0||state!='play')return;
  hurtN++;
  if(P.shield){P.shield=false;P.inv=1;SFX.pot();ring(P.x+13,P.y+23,'#7fe3ff',60);burst(P.x+13,P.y+23,'#bff3ff',20);return}
  P.hp--;P.inv=1.6;shake=.3;combo=0;comboT=0;SFX.hurt();burst(P.x+13,P.y+20,'#ff5577',18);
  P.vy=-330;P.vx=(P.x<from?-1:1)*220;P.kb=.25;
  if(P.hp<=0)die();
}
function die(){
  deathN++;lives--;SFX.hurt();burst(P.x+13,P.y+20,'#ffd76a',40,320);shake=.4;combo=0;comboT=0;
  if(lives<=0){state='over';stateT=0;finish();return}
  const sp=P.sp;P=newPlayer(L.respawn.x,L.respawn.y);P.sp=sp;P.inv=2;eshots=[];zone=null;openT=0;
  cam=clamp(P.x-W*.4,0,L.len-W);
  if(boss&&!boss.dead){const b=mkBoss(lvlN);b.hp=Math.min(b.max,boss.hp+(b.max*.2|0));boss=b}
}
function finish(){
  newRec=-1;
  if(score>0){const r={s:score,l:lvlN+1,w:won?1:0};save.best.push(r);save.best.sort((a,b)=>b.s-a.s);save.best=save.best.slice(0,5);newRec=save.best.indexOf(r)}
  store();
}
function drop(x,y,k,gy){drops.push({x,y,vx:(Math.random()-.5)*170,vy:-330,gy:gy===undefined?floorAt(x,y)-12:gy,k,t:k=='gem'?8:14,T:k=='gem'?8:14})}
function take(k,x,y){
  if(k=='gem'){score+=50;gemsN++;SFX.gem();burst(x,y,'#7ff6ff',8,110);if(comboT>0)comboT=Math.max(comboT,2);
    if(gemsN%25==0){lives++;say('25 самоцветов: +1 жизнь');SFX.life()}}
  else if(k=='heart'){if(P.hp<maxHp()){P.hp++;pop(x,y-20,'+♥','#ff7a9a')}else{score+=200;pop(x,y-20,'+200')}SFX.pick();burst(x,y,'#ff7a9a',14,140)}
  else if(k=='shield'){P.shield=true;say('Щит: выдержит один удар');SFX.pick();ring(x,y,'#7fe3ff',50)}
  else if(k=='rapid'){P.rapid=12;say('Заряд: чары вдвое быстрее!');SFX.pick();ring(x,y,'#ffd76a',50)}
  else{lives++;say('+1 жизнь');SFX.life();ring(x,y,'#ffd76a',50)}
}
function cast(){
  const s=SPELLS[P.sp],x=P.x+13+P.face*24,y=P.y+18,aim=P.face;
  const o={x,y,vx:aim*620,vy:0,t:.8,k:P.sp,dmg:s.dmg,c:s.c,hitset:new Set()};
  if(P.sp==1){o.vx=aim*420;o.vy=-260;o.t=1.6}
  if(P.sp==3){o.vx=aim*520;o.t=.9}
  /* лёгкое самонаведение по высоте, чтобы доставать летунов */
  const targets=L.foes.filter(f=>!f.dead&&f.fr<=0&&(f.t!='stal'||f.st==2)&&(f.x-x)*aim>0&&Math.abs(f.x-x)<380&&Math.abs(f.y-y)<230);
  for(const z of L.seals)if(!z.open&&(z.x-x)*aim>0&&Math.abs(z.x-x)<380&&Math.abs(z.y-34-y)<160)targets.push({x:z.x,y:z.y-34});
  if(boss.awake&&!boss.dead&&(boss.x-x)*aim>-60)targets.push(boss);
  if(targets.length&&P.sp!=1){targets.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));
    const f=targets[0],a=Math.atan2(f.y-y,Math.abs(f.x-x)+1),v=Math.abs(o.vx),c=clamp(a,-.8,.8);
    o.vx=aim*v*Math.cos(c);o.vy=v*Math.sin(c)}
  shots.push(o);P.cd=s.cd*(P.rapid>0?.5:1);P.castT=.18;SFX.cast(P.sp);burst(x,y,s.c,5,90);
}
function hitSeal(z,d){
  if(z.open)return;z.hp-=d;z.hurt=.15;SFX.hit();
  if(z.hp<=0){z.open=true;shards(z.x,z.y-32,'#8d89b8',16);smoke(z.x,z.y-30,6);SFX.boom();SFX.secret();say('Тайный ход!');shake=.2}
}
function breakPot(q){
  if(q.dead)return;q.dead=true;SFX.pot();shards(q.x,q.y-16,['#9a7be0','#c0805a','#e8d8ff'][lvlN],9);score+=10;
  const r=Math.random();drop(q.x,q.y-20,r<.12&&P.hp<maxHp()?'heart':'gem',q.y-12);if(r>.6)drop(q.x,q.y-20,'gem',q.y-12);
}
function explode(x,y){
  burst(x,y,'#ff8a3d',34,330);ring(x,y,'#ffd9a0',90);smoke(x,y,7);shake=Math.max(shake,.15);SFX.boom();
  for(const f of L.foes)if(!f.dead&&Math.hypot(f.x-x,f.y-y)<90)hurtFoe(f,3);
  if(!boss.dead&&boss.awake&&Math.hypot(boss.x-x,boss.y-y)<130)hurtBoss(3);
  for(const z of L.seals)if(Math.hypot(z.x-x,z.y-32-y)<100)hitSeal(z,3);
  for(const q of L.pots)if(Math.hypot(q.x-x,q.y-14-y)<90)breakPot(q);
}
function hurtFoe(f,d){
  f.hp-=d;f.hurt=.12;SFX.hit();
  if(f.hp>0)return;
  f.dead=true;f.fr=0;burst(f.x,f.y,'#c9a2ff',22,260);ring(f.x,f.y,'#ffffff',38);
  if(f.t=='stal'){score+=50;shards(f.x,f.y,'#6a55a8',8);return}
  if(!f.sum)L.st.kills++;
  combo=comboT>0?combo+1:1;comboT=3;
  const pts=(f.t=='golem'?200:100)*Math.min(combo,8);score+=pts;pop(f.x,f.y-24,'+'+pts,combo>1?'#ffd76a':'#fff');
  if(combo>1)SFX.combo(combo);
  const r=Math.random();if(r<.1&&P.hp<maxHp())drop(f.x,f.y,'heart');else if(r<.4)drop(f.x,f.y,'gem');
}
function hurtBoss(d){
  if(boss.dead||!boss.awake)return;
  boss.hp-=d;boss.hurt=.12;SFX.hit();
  if(boss.hp<=0){boss.hp=0;boss.dead=true;boss.die=3;boss.bolts=[];score+=[2000,3000,5000][lvlN];eshots=[];SFX.win();SFX.boom();say(BOSSEND[lvlN],3);
    for(const f of L.foes)if(f.sum&&!f.dead){f.dead=true;burst(f.x,f.y,'#8dffcf',16)}}
}
function enterRoom(k,back){
  const r=L.rooms[k];r.back=back;zone={x0:r.x,x1:r.x+r.w,k};P.x=r.x+60;P.y=r.y-240;P.vx=0;P.vy=0;P.inv=Math.max(P.inv,.5);cam=r.x;roomN++;openT=0;shots=[];eshots=[];
  if(!r.seen){r.seen=true;L.st.secrets++;score+=500;say('Тайник найден! +500',3)}
  SFX.secret();
}
function exitRoom(){
  const r=L.rooms[zone.k];zone=null;P.x=r.back.x-13;P.y=r.back.y;P.vx=0;P.vy=0;P.inv=Math.max(P.inv,1);cam=clamp(P.x-W*.4,0,L.len-W);roomN++;openT=0;
}
function clearLevel(){
  spells=Math.max(spells,lvlN+2);
  const st=L.st,tb=Math.max(0,300-(L.t|0))*10;
  tally={gems:st.gems,gt:L.tot.gems,kills:st.kills,kt:L.tot.foes,sec:st.secrets,time:L.t,tb};
  score+=tb;save.unl=Math.max(save.unl|0,Math.min(2,lvlN+1));store();
  state='clear';stateT=0;SFX.win();
}

/* ---------- враги ---------- */
function foesUpd(dt){
  const px=P.x+13;
  for(const f of L.foes){
    if(f.dead||Math.abs(f.x-P.x)>900)continue;
    f.hurt-=dt;f.sq-=dt;
    if(f.fr>0){f.fr-=dt;continue}
    f.p+=dt;const D=FO[f.t],r=D.r;
    switch(f.t){
      case'beetle':case'shroom':case'imp':case'golem':{
        const sp=f.t=='golem'?35:f.t=='imp'?95:60,nx=f.x+f.vx*sp*dt,ex=nx+f.vx*20,fy=f.y0+D.f;
        let fl=false;for(const s of L.solids)if(ex>s.x&&ex<s.x+s.w&&Math.abs(s.y-fy)<12){fl=true;break}
        if(!fl||Math.abs(nx-f.x0)>130)f.vx*=-1;else f.x=nx;break}
      case'bat':case'wisp':case'harpy':
        f.x=f.x0+Math.sin(f.p*1.1)*90;f.y=f.y0+Math.sin(f.p*2.3)*45;f.vx=Math.cos(f.p*1.1)>0?1:-1;f.cd-=dt;
        if(f.t!='bat'&&f.cd<=0&&Math.abs(f.x-P.x)<420){f.cd=2.8;const a=Math.atan2(P.y+20-f.y,px-f.x);
          eshots.push({x:f.x,y:f.y,vx:Math.cos(a)*220,vy:Math.sin(a)*220,t:3,c:f.t=='wisp'?'#8dffcf':'#ff8ad8'})}
        break;
      case'slime':
        if(f.st==0){f.cd-=dt;if(f.cd<=0&&Math.abs(px-f.x)<380){f.st=1;f.vy=-480;f.vx=px>f.x?1:-1;f.cd=1.2+Math.random()*.6}}
        else{f.vy+=G*.8*dt;f.y+=f.vy*dt;f.x=clamp(f.x+f.vx*150*dt,f.xa,f.xb);if(f.y>=f.gy&&f.vy>0){f.y=f.gy;f.st=0;f.sq=.2}}
        break;
      case'stal':
        if(f.st==0){if(px>f.x-190&&px<f.x+40&&!zone){f.st=1;f.cd=.3}}
        else if(f.st==1){f.cd-=dt;if(f.cd<=0){f.st=2;f.vy=0}}
        else{f.vy+=G*dt;f.y+=f.vy*dt;if(f.y>H+60||hitSolid(f.x,f.y+18)){f.dead=true;shards(f.x,f.y,'#6a55a8',8);burst(f.x,f.y+10,'#c9b4ff',10,160);SFX.pot()}}
        break;
      case'spider':{
        const ty=Math.abs(px-f.x)<120?Math.min(P.y+16,f.gy):f.y0;f.y+=clamp(ty-f.y,-170*dt,270*dt);break}
      case'cloud':
        f.x=f.x0+Math.sin(f.p*.7)*110;f.cd-=dt;
        if(f.st==0){if(f.cd<=0&&Math.abs(px-f.x)<320){f.st=1;f.cd=.7}}
        else if(f.st==1){if(f.cd<=0){f.st=2;f.cd=.22;SFX.zap()}}
        else{if(Math.abs(px-f.x)<24&&P.y>f.y)damage(f.x);if(f.cd<=0){f.st=0;f.cd=2.4}}
        break;
      case'bud':
        f.cd-=dt;
        if(f.cd<=0&&Math.abs(px-f.x)<460){f.cd=2.3;f.sq=.25;const T=1,y0=f.y-14;
          eshots.push({x:f.x,y:y0,vx:(px-f.x)/T,vy:(P.y+20-y0-450*T*T)/T,g:900,t:3,c:'#d8ff7a',k:'seed'})}
        break;
    }
    if((f.t!='stal'||f.st==2)&&P.x<f.x+r&&P.x+P.w>f.x-r&&P.y<f.y+r&&P.y+P.h>f.y-r+4)damage(f.x);
  }
}

/* ---------- хозяева ярусов ---------- */
function bossUpd(dt){
  const b=boss,A=L.arena;
  if(!b.awake&&!b.dead&&!zone&&P.x>A.x+150){b.awake=true;b.t=0;b.cd=1.6;say(BOSSN[b.k]+'!');SFX.roar();shake=.3}
  if(b.awake&&!b.dead){
    b.t+=dt;b.hurt-=dt;b.sq-=dt;
    const rage=b.hp<b.max/2,px=P.x+13,py=P.y+23;
    if(b.k==0){
      const fl=440-b.ry;b.face=px<b.x?-1:1;
      if(b.st==0){b.y=fl;b.cd-=dt;
        if(b.cd<=0){b.n++;
          if(b.n%3==0){const k=rage?5:3,y0=b.y-50;
            for(let i=0;i<k;i++){const tx=px+(i-(k-1)/2)*120,T=1.15+i*.04;eshots.push({x:b.x,y:y0,vx:(tx-b.x)/T,vy:(py-y0-450*T*T)/T,g:900,t:4,c:'#b38aff',k:'shard'})}
            b.cd=rage?1:1.5;b.sq=.3;SFX.cast(2)}
          else{const tx=clamp(px,A.x+90,A.x+A.w-90),T=.95;b.vx=(tx-b.x)/T;b.vy=-750*T;b.st=1;SFX.jump()}}}
      else{b.vy+=1500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
        if(b.y>=fl&&b.vy>0){b.y=fl;b.st=0;b.cd=rage?.8:1.3;b.sq=.3;shake=.35;SFX.boom();burst(b.x,440,'#c9b4ff',26,260);
          for(const d of[-1,1])eshots.push({x:b.x+d*50,y:426,vx:d*(rage?340:270),vy:0,t:1.6,c:'#c9a2ff',k:'wave'})}}
    }else if(b.k==1){
      if(b.st==0){
        const tx=A.x+A.w/2+Math.sin(b.t*.6)*440,ty=150+Math.sin(b.t*1.3)*45;b.face=px<b.x?-1:1;
        b.x+=(tx-b.x)*Math.min(1,dt*1.6);b.y+=(ty-b.y)*Math.min(1,dt*1.6);b.cd-=dt;
        if(b.cd<=0){b.n++;const m=b.n%3;
          if(m==2){b.st=1;b.cd=.7;SFX.roar()}
          else if(m==0&&rage&&L.foes.filter(f=>f.sum&&!f.dead).length<2){
            for(const d of[-1,1]){const fx=clamp(b.x+d*230,A.x+120,A.x+A.w-120);
              L.foes.push({t:'wisp',x:fx,y:210,x0:fx,y0:210,vx:d,vy:0,hp:2,fr:0,cd:1.5,p:0,hurt:0,dead:false,st:0,sq:0,sum:true});burst(fx,210,'#8dffcf',18)}
            b.cd=1.8;SFX.secret()}
          else{const a=Math.atan2(py-b.y,px-b.x),k=rage?3:2;
            for(let i=-k;i<=k;i++)eshots.push({x:b.x,y:b.y+20,vx:Math.cos(a+i*.2)*250,vy:Math.sin(a+i*.2)*250,t:4,c:'#e8d8ff',k:'feather'});
            b.cd=rage?1.5:2.1;SFX.cast(3)}}}
      else if(b.st==1){b.cd-=dt;
        if(b.cd<=0){b.st=2;b.u=0;b.ax=b.x;b.ay=b.y;b.bx=clamp(px,A.x+80,A.x+A.w-80);b.by=800-b.y;b.ex=clamp(2*b.bx-b.x,A.x+100,A.x+A.w-100)}}
      else{b.u+=dt/(rage?1.05:1.35);const u=Math.min(1,b.u),v=1-u,ox=b.x;
        b.x=v*v*b.ax+2*u*v*b.bx+u*u*b.ex;b.y=v*v*b.ay+2*u*v*b.by+u*u*b.ay;if(b.x!=ox)b.face=b.x>ox?1:-1;
        if(u>=1){b.st=0;b.cd=rage?1:1.5}}
    }else{
      const tx=A.x+A.w/2+Math.sin(b.t*(rage?.85:.55))*450,ty=215+Math.sin(b.t*1.4)*110;b.face=px<b.x?-1:1;
      b.x+=(tx-b.x)*Math.min(1,dt*1.5);b.y+=(ty-b.y)*Math.min(1,dt*1.5);b.cd-=dt;
      if(b.cd<=0){b.cd=rage?1.7:2.4;b.n++;const m=b.n%3;
        if(m==1){const a=Math.atan2(py-b.y,px-b.x),k=rage?2:1;for(let i=-k;i<=k;i++)eshots.push({x:b.x,y:b.y+20,vx:Math.cos(a+i*.28)*230,vy:Math.sin(a+i*.28)*230,t:4,c:'#9fb6ff'})}
        else if(m==2)for(let i=0;i<(rage?6:4);i++)eshots.push({x:P.x-200+i*(rage?90:140)+Math.random()*50,y:-30-Math.random()*90,vx:0,vy:240,t:4,c:'#fff59a'});
        else{const k=rage?3:1;for(let i=0;i<k;i++)b.bolts.push({x:clamp(px+(i-(k-1)/2)*170+(Math.random()-.5)*40,A.x+30,A.x+A.w-30),t:.9+i*.12})}}
      for(const z of b.bolts){const o=z.t;z.t-=dt;
        if(o>0&&z.t<=0){SFX.thunder();shake=.3;flash=.8;burst(z.x,440,'#fff59a',20,300)}
        if(z.t<=0&&z.t>-.16&&Math.abs(px-z.x)<30)damage(z.x)}
      keep(b.bolts,z=>z.t>-.3);
    }
    if(((px-b.x)/(b.rx-8))**2+((py-b.y)/(b.ry-6))**2<1)damage(b.x);
  }
  if(b.dead&&!b.done){
    b.die-=dt;
    if(b.die>0){if(Math.random()<.4)burst(b.x+(Math.random()-.5)*180,b.y+(Math.random()-.5)*90,['#ffd76a','#7fe3ff','#ff8ad8'][Math.random()*3|0],14,240)}
    else{b.done=true;
      if(b.k<2){L.exit={x:A.x+A.w-160,y:440};L.items.push({x:A.x+A.w/2,y:385,spell:b.k+1,got:false});say('Путь открыт! Забери новую чару',3.5);SFX.secret()}
      else{won=true;score+=lives*1000;save.unl=2;state='end';stateT=0;finish()}}
  }
}

/* ---------- шаг игры ---------- */
function update(dt){
  time+=dt;stateT+=dt;msgT-=dt;bannerT-=dt;openT+=dt;shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt*2.5);
  if(hit.m){muted=!muted;save.mute=muted;store()}
  if(hit.v)setRetro(!retro);
  if(state=='trans'){if(stateT>.6&&transCb){const f=transCb;transCb=null;f()}return}
  if(scene=='title'){titleUpd();return}
  if(state=='over'||state=='end'){
    updParts(dt);
    if(state=='end'&&Math.random()<.04)burst(cam+Math.random()*W,80+Math.random()*220,['#ffd76a','#7fe3ff','#ff8ad8','#b8ffb0'][Math.random()*4|0],18,220);
    if(stateT>1.5&&(hit.f||hit.j))go(()=>{scene='title';state='title';stateT=0;openT=0;sel=Math.min(2,save.unl|0)});
    return}
  if(state=='clear'){if(stateT>1.5&&(hit.f||hit.j)||stateT>25)go(()=>load(lvlN+1));return}
  if(state=='pause'){if(hit.p||hit.f)state='play';return}
  if(hit.p){state='pause';return}
  updParts(dt);L.t+=dt;comboT-=dt;if(comboT<=0)combo=0;

  for(const m of L.movers){const nx=m.x0+(m.x1-m.x0)*(.5-.5*Math.cos(time*1.3+m.p));m.dx=nx-m.x;m.x=nx}
  for(const c of L.crumb){
    if(c.st==1){c.t-=dt;if(c.t<=0){c.st=2;c.off=true;c.t=2.6;c.vy=0}}
    else if(c.st==2){c.vy+=G*dt;c.y+=c.vy*dt;c.t-=dt;if(c.t<=0){c.st=0;c.off=false;c.y=c.y0}}}
  if(P.on){if(P.on.dx!==undefined)P.x+=P.on.dx;if(P.on.st===0&&P.on.y0!==undefined){P.on.st=1;P.on.t=.45}}

  /* героиня */
  P.inv-=dt;P.cd-=dt;P.kb-=dt;P.castT-=dt;P.landT-=dt;P.rapid-=dt;
  const dir=(key.r?1:0)-(key.l?1:0);
  if(P.kb<=0){P.vx+=(dir*RUN-P.vx)*Math.min(1,dt*(P.ground?18:12));if(dir)P.face=dir}
  P.anim+=Math.abs(P.vx)*dt*.05;
  P.coyote=P.ground?.1:P.coyote-dt;if(P.ground)P.air=0;
  P.buf=hit.j?.12:P.buf-dt;
  if(P.buf>0){
    if(P.coyote>0){P.vy=-JUMP;P.coyote=0;P.buf=0;P.nocut=false;SFX.jump();burst(P.x+13,P.y+46,'#aaaaaa',6,80)}
    else if(spells>=4&&P.air<1){P.vy=-JUMP*.9;P.air++;P.buf=0;P.nocut=false;SFX.djump();burst(P.x+13,P.y+46,'#b8ffb0',14,150);ring(P.x+13,P.y+46,'#b8ffb0',30)}
  }
  if(!key.j&&P.vy<-220&&!P.nocut)P.vy=-220;
  if(P.vy>=0)P.nocut=false;
  const pvy=P.vy,wasG=P.ground;
  P.vy=Math.min(900,P.vy+G*dt);
  move(P,dt,solidsAll());
  if(P.ground&&!wasG&&pvy>300){P.landT=.14;burst(P.x+13,P.y+46,'#cfc8e8',5,70)}
  for(const p of L.pads){p.t-=dt;
    if(P.ground&&Math.abs(P.x+13-p.x)<30&&Math.abs(P.y+P.h-p.y)<3){P.vy=-950;P.ground=false;P.coyote=0;P.nocut=true;P.air=0;p.t=.35;SFX.bounce();burst(p.x,p.y-8,'#ffffff',10,160)}}
  const A=L.arena,lock=boss.awake&&!boss.dead;
  if(zone)P.x=clamp(P.x,zone.x0,zone.x1-P.w);else P.x=clamp(P.x,lock?A.x:0,(lock?A.x+A.w:L.len)-P.w);
  if(P.y>H+80){
    const h=!zone&&L.holes.find(h=>P.x+13>h.x0-12&&P.x+13<h.x1+12);
    if(h)enterRoom(h.room,{x:h.x1+40,y:h.by});else{die();if(state!='play')return}}
  if(hit.s&&spells>1){P.sp=(P.sp+1)%spells;say(SPELLS[P.sp].n,1)}
  for(let i=0;i<spells;i++)if(hit[i+1]&&P.sp!=i){P.sp=i;say(SPELLS[i].n,1)}
  if(key.f&&P.cd<=0)cast();

  const pcx=P.x+13,pcy=P.y+23;
  for(const s of L.spikes)if(over(P,{x:s.x+6,y:s.y+4,w:s.w-12,h:s.h}))damage(s.x+s.w/2);
  for(const c of L.checks)if(!c.lit&&P.x>c.x-20&&!zone){c.lit=true;L.respawn={x:c.x,y:c.y-50};P.hp=maxHp();say('Фонарь зажжён — отсюда начнёшь заново');SFX.gem();burst(c.x,c.y-70,'#ffd76a',30)}
  for(const q of L.gems)if(!q.got&&Math.abs(q.x-pcx)<34&&Math.hypot(q.x-pcx,q.y-pcy)<34){q.got=true;L.st.gems++;take('gem',q.x,q.y)}
  for(const it of L.items)if(!it.got&&Math.hypot(it.x-pcx,it.y-pcy)<40){it.got=true;spells=Math.max(spells,it.spell+1);P.sp=it.spell;P.hp=maxHp();SFX.win();
    say(SPELLTIP[it.spell]+(touch?'':' (C — сменить)'),4.5);burst(it.x,it.y,SPELLS[it.spell].c,40);ring(it.x,it.y,SPELLS[it.spell].c,80)}
  for(const c of L.chests)if(!c.open&&Math.abs(pcx-c.x)<30&&Math.abs(P.y+P.h-c.y)<30){c.open=true;SFX.pick();burst(c.x,c.y-16,'#ffd76a',16,160);
    drop(c.x,c.y-24,c.b,c.y-12);for(let i=0;i<3;i++)drop(c.x,c.y-24,'gem',c.y-12)}
  for(const z of L.seals){z.hurt-=dt;if(z.open&&!zone&&P.ground&&Math.abs(pcx-z.x)<18&&Math.abs(P.y+P.h-z.y)<6)enterRoom(z.room,{x:z.x-70,y:z.y-P.h})}
  if(zone){
    const r=L.rooms[zone.k],st=r.star;
    if(!st.got&&Math.hypot(st.x-pcx,st.y-pcy)<38){st.got=true;score+=1000;const was=save.stars;save.stars|=1<<(lvlN*2+r.k);store();
      let c=0;for(let i=0;i<6;i++)c+=save.stars>>i&1;
      say(save.stars==63&&was!=63?'Все шесть звёзд! Теперь у тебя четыре сердца':'Звезда тайника! '+c+' из 6',4);
      if(save.stars==63)P.hp=4;SFX.life();burst(st.x,st.y,'#ffd76a',40,260);ring(st.x,st.y,'#ffd76a',90)}
    if(Math.abs(pcx-r.door.x)<22&&P.y+P.h>r.door.y-80)exitRoom();
  }
  if(L.exit&&Math.abs(pcx-L.exit.x)<30&&P.y+P.h>L.exit.y-90){clearLevel();return} // чару нельзя пропустить: выход выдаёт её сам

  for(const d of drops){
    d.t-=dt;d.vy+=900*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;
    if(d.y>=d.gy&&d.vy>0){d.y=d.gy;d.vy*=-.45;d.vx*=.5;if(Math.abs(d.vy)<40)d.vy=0}
    const dx=pcx-d.x,dy=pcy-d.y,dd=Math.hypot(dx,dy);
    if(d.t<d.T-.35&&dd<34){d.t=0;take(d.k,d.x,d.y)}else if(dd<90&&d.k=='gem'&&d.t<d.T-.35){d.x+=dx*dt*5;d.y+=dy*dt*5}
  }
  keep(drops,d=>d.t>0&&d.y<H+60);

  foesUpd(dt);

  /* чары */
  for(const s of shots){
    s.t-=dt;if(s.k==1)s.vy+=800*dt;
    s.x+=s.vx*dt;s.y+=s.vy*dt;
    if(Math.random()<.6)part({x:s.x,y:s.y,vx:(Math.random()-.5)*60,vy:(Math.random()-.5)*60,t:.3,c:s.c,r:2,k:0,gv:s.k==1?-120:300});
    for(const f of L.foes){
      if(s.t<=0)break;
      if(f.dead||s.hitset.has(f)||Math.hypot(f.x-s.x,f.y-s.y)>(f.t=='golem'?36:26))continue;
      s.hitset.add(f);
      if(s.k==1){explode(s.x,s.y);s.t=0;continue}
      hurtFoe(f,s.dmg);ring(s.x,s.y,s.c,22);
      if(s.k==2&&!f.dead&&f.t!='stal'){f.fr=4;burst(f.x,f.y,'#cdf6ff',16)}
      if(s.k!=3)s.t=0;
    }
    if(s.t>0&&boss.awake&&!boss.dead&&!s.hitset.has(boss)&&((s.x-boss.x)/boss.rx)**2+((s.y-boss.y)/boss.ry)**2<1){
      s.hitset.add(boss);
      if(s.k==1)explode(s.x,s.y);else{hurtBoss(s.k>=2?2:1);ring(s.x,s.y,s.c,26)}
      s.t=0;
    }
    for(const z of L.seals)if(s.t>0&&!z.open&&Math.abs(s.x-z.x)<24&&s.y>z.y-70&&s.y<z.y+4){if(s.k==1)explode(s.x,s.y);else{hitSeal(z,1);burst(s.x,s.y,s.c,8,120)}s.t=0}
    for(const q of L.pots)if(s.t>0&&!q.dead&&Math.abs(s.x-q.x)<18&&s.y>q.y-36&&s.y<q.y+2){if(s.k==1)explode(s.x,s.y);else breakPot(q);if(s.k!=3)s.t=0}
    if(s.t>0&&hitSolid(s.x,s.y)){if(s.k==1)explode(s.x,s.y);else burst(s.x,s.y,s.c,6,80);s.t=0}
  }
  keep(shots,s=>s.t>0&&s.y<H+50);
  for(const s of eshots){
    s.t-=dt;if(s.g)s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;
    if(s.k=='wave'){
      if(s.x<A.x+10||s.x>A.x+A.w-10)s.t=0;
      if(Math.abs(s.x-pcx)<22&&P.y+P.h>s.y-14)damage(s.x);
      if(Math.random()<.4)part({x:s.x,y:s.y+12,vx:(Math.random()-.5)*80,vy:-60-Math.random()*120,t:.35,c:s.c,r:2.5,k:0,gv:300})}
    else if(Math.hypot(s.x-pcx,s.y-pcy)<22){s.t=0;damage(s.x)}
    else if(s.g&&s.vy>0&&hitSolid(s.x,s.y)){s.t=0;burst(s.x,s.y,s.c,8,120)}
  }
  keep(eshots,s=>s.t>0);

  bossUpd(dt);
  if(state!='play')return;
  let lo=0,hi=L.len-W;if(zone){lo=zone.x0;hi=zone.x1-W}else if(lock){lo=A.x;hi=A.x+A.w-W}
  const tc=clamp(P.x-W*.4+P.face*60,lo,Math.max(lo,hi));
  cam+=(tc-cam)*Math.min(1,dt*6);
}
function titleUpd(){
  const m=Math.min(2,save.unl|0);
  if(hit.l&&sel>0){sel--;SFX.pick()}
  if(hit.r&&sel<m){sel++;SFX.pick()}
  for(let i=0;i<=m;i++)if(hit[i+1])sel=i;
  if(stateT>.4&&(hit.f||hit.j)){const n=sel;go(()=>start(n))}
}

/* для проверочного бота: снимок и откат мира */
const Z={
  snap:()=>structuredClone({L,P,boss,shots,eshots,drops,zone,v:[time,cam,score,lives,spells,state,stateT,combo,comboT,gemsN,deathN,hurtN,roomN,msgT,shake,lvlN,openT,bannerT,won,flash]}),
  restore(s){({L,P,boss,shots,eshots,drops,zone}=s);[time,cam,score,lives,spells,state,stateT,combo,comboT,gemsN,deathN,hurtN,roomN,msgT,shake,lvlN,openT,bannerT,won,flash]=s.v;parts=[];floats=[]}
};
window.Z=Z;
