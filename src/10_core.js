"use strict";
/* Зарница: три яруса — своя аркада про фонарщицу. index.html собирается из src/ скриптом build.sh */
const VER='2.0'; // номер версии: виден на заставке и на плитке moyto.ru (version.json пишет build.sh); поднимать при каждой выкладке
let W=960;
const H=540,G=1700,RUN=260,JUMP=640,RS=3,TAU=Math.PI*2;
const $=id=>document.getElementById(id);
const cv=$('c'),pv=$('p'),scanEl=$('scan');
const cg=cv.getContext('2d'),rv=document.createElement('canvas'),rg=rv.getContext('2d'),pg=pv.getContext('2d',{willReadFrequently:true});
let g=cg,scale=1,Q=1,qcap=2,retro=false;
const coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
if(!cg.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(typeof r=='number'?r:0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}

function fit(){
  const iw=innerWidth||960,ih=innerHeight||540;
  const nw=iw>ih?clamp(Math.round(H*iw/ih/6)*6,960,1284):960;
  scale=Math.min(iw/nw,ih/H);
  const q0=scale*Math.min(devicePixelRatio||1,2),nq=Math.min(qcap,q0>1.6&&!coarse?2:q0>1.15?1.5:1);
  if(nq!=Q||nw!=W){Q=nq;W=nw;flush()}
  if(cv.width!=W*Q||cv.height!=H*Q){cv.width=W*Q;cv.height=H*Q}
  if(rv.width!=W/RS){rv.width=pv.width=W/RS;rv.height=pv.height=H/RS}
  for(const e of[cv,pv,scanEl]){e.style.width=W*scale+'px';e.style.height=H*scale+'px'}
  scanEl.style.background='radial-gradient(ellipse at center,transparent 58%,rgba(0,0,0,.5) 100%),linear-gradient(to bottom,transparent 0,transparent 64%,rgba(0,0,0,.3) 64%,rgba(0,0,0,.3) 100%)';
  scanEl.style.backgroundSize='100% 100%,100% '+RS*scale+'px';
  layoutBtns();
}
addEventListener('resize',()=>fit());

/* ---------- сохранение ---------- */
const SK='zarnica.v2',save={best:[],unl:0,stars:0,retro:false,mute:false};
try{Object.assign(save,JSON.parse(localStorage.getItem(SK)||'{}'))}catch(e){}
function store(){try{localStorage.setItem(SK,JSON.stringify(save))}catch(e){}}

/* ---------- звук ---------- */
let ac=null,master=null,muted=!!save.mute,musicT=0,step=0,nbuf=null;
function audio(){
  if(ac){if(ac.state!='running')ac.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  ac=new A();master=ac.createGain();master.gain.value=.5;master.connect(ac.destination);
  nbuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  musicT=ac.currentTime+.1;
}
function tone(f,dur,type,vol,slide,when){
  if(!ac||muted)return;
  const t=when||ac.currentTime,o=ac.createOscillator(),v=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(v);v.connect(master);o.start(t);o.stop(t+dur);
}
function noise(dur,vol,fr,when,slide){
  if(!ac||muted||!nbuf)return;
  const t=when||ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();
  s.buffer=nbuf;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(fr,t);
  if(slide)f.frequency.exponentialRampToValueAtTime(slide,t+dur);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);
  s.connect(f);f.connect(v);v.connect(master);s.start(t,Math.random()*.5);s.stop(t+dur);
}
function vib(ms){if(touch&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}
const arp=(notes,base,type,vol,gap)=>notes.forEach((n,i)=>ac&&tone(base*2**(n/12),.28,type,vol,0,ac.currentTime+i*gap));
const SFX={
  jump:()=>tone(260,.14,'square',.07,520),
  djump:()=>tone(390,.16,'square',.07,820),
  cast:k=>tone([900,520,1200,700][k||0],.12,k==1?'sawtooth':'triangle',.1,[300,180,600,1400][k||0]),
  hit:()=>tone(180,.12,'sawtooth',.12,60),
  gem:()=>{tone(880,.1,'sine',.18);tone(1320,.18,'sine',.13,0,ac&&ac.currentTime+.07)},
  hurt:()=>{tone(300,.4,'sawtooth',.18,50);vib(60)},
  boom:()=>{noise(.45,.5,900,0,80);tone(90,.35,'sine',.3,35)},
  thunder:()=>noise(1.1,.6,2400,0,90),
  zap:()=>noise(.2,.3,6000,0,800),
  pot:()=>{noise(.12,.3,3000,0,600);tone(520,.08,'square',.05,260)},
  bounce:()=>tone(180,.25,'sine',.25,720),
  pick:()=>tone(660,.15,'triangle',.15,990),
  combo:n=>tone(520*2**(Math.min(n,8)/6),.12,'square',.07),
  secret:()=>arp([0,3,7,10,15],523,'square',.07,.08),
  life:()=>arp([0,7,12,19],523,'triangle',.16,.09),
  win:()=>arp([0,4,7,12,16],392,'triangle',.18,.11),
  roar:()=>{tone(70,.7,'sawtooth',.25,40);noise(.6,.25,500,0,100)}
};
/* собственная мелодия: три лада на три яруса и тревожный — на хозяев ярусов */
const SONGS=[
 {root:110,bpm:96, mel:[0,-1,3,-1,7,5,3,-1, 2,-1,5,-1,3,2,0,-1], bass:[0,0,-4,-2]},
 {root:130.8,bpm:116,mel:[7,-1,9,7,4,-1,2,4, 7,12,-1,9,7,4,2,-1], bass:[0,5,-3,7]},
 {root:146.8,bpm:128,mel:[12,7,11,-1,14,11,7,-1, 9,12,16,-1,14,11,12,-1], bass:[0,7,5,2]},
 {root:98,bpm:140,  mel:[0,0,3,0,6,0,5,3, 0,0,8,0,7,6,3,1], bass:[0,0,1,-2]}
];
function music(){
  if(!ac||muted||state=='pause'){if(ac)musicT=ac.currentTime+.05;return}
  if(musicT<ac.currentTime)musicT=ac.currentTime+.05;
  const fight=scene=='game'&&boss&&boss.awake&&!boss.dead;
  const s=SONGS[fight?3:scene=='title'?sel:lvlN],d=30/s.bpm;let n=0;
  while(musicT<ac.currentTime+.15&&n++<8){
    const m=s.mel[step%16],b=s.bass[(step>>4)%4];
    if(m>=0)tone(s.root*2*2**(m/12),d*(retro?.9:1.6),retro?'square':'triangle',retro?.035:.07,0,musicT);
    if(step%4==0)tone(s.root*2**(b/12)/2,d*3.5,retro?'triangle':'sine',.16,0,musicT);
    if(step%2==1)tone(s.root*4*2**((b+[0,7,12,7][(step>>1)%4])/12),d*.7,'square',.012,0,musicT);
    if(fight||lvlN>0||scene=='title'){if(step%8==0)noise(.1,.16,260,musicT,60);if(step%4==2)noise(.03,.035,9000,musicT)}
    step++;musicT+=d;
  }
}

/* ---------- ввод ---------- */
const key={},hit={};
const MAP={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'j',KeyW:'j',Space:'j',KeyZ:'j',
 KeyX:'f',KeyJ:'f',ControlLeft:'f',Enter:'f',KeyC:'s',KeyK:'s',ShiftLeft:'s',KeyV:'v',KeyP:'p',Escape:'p',KeyM:'m',
 Digit1:'1',Digit2:'2',Digit3:'3',Digit4:'4'};
function press(k){if(!key[k])hit[k]=true;key[k]=true;audio()}
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){e.preventDefault();press(k)}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)key[k]=false});
addEventListener('blur',()=>{for(const k in key)key[k]=false;touches.clear()});
let touch=false,BTN=[];const touches=new Map();
function layoutBtns(){
  BTN=[{k:'l',x:86,y:462,r:54},{k:'r',x:212,y:462,r:54},{k:'j',x:W-84,y:448,r:60},{k:'f',x:W-214,y:478,r:50},{k:'s',x:W-92,y:318,r:38},
   {k:'p',x:W-36,y:104,r:24},{k:'v',x:W-92,y:104,r:24},{k:'m',x:W-148,y:104,r:24}];
}
function tpos(e){const r=(retro?pv:cv).getBoundingClientRect();return[(e.clientX-r.left)/scale,(e.clientY-r.top)/scale]}
function btnAt([x,y]){let best=null,bd=1.35;for(const b of BTN){const d=Math.hypot(x-b.x,y-b.y)/b.r;if(d<bd){bd=d;best=b.k}}return best}
function sync(){const on=new Set(touches.values());for(const b of BTN){if(on.has(b.k))press(b.k);else key[b.k]=false}}
addEventListener('pointerdown',e=>{
  audio();
  if(e.pointerType!='mouse'){
    if(!touch&&document.documentElement.requestFullscreen)try{document.documentElement.requestFullscreen().catch(()=>{})}catch(x){}
    touch=true;
  }
  const p=tpos(e),b=touch?btnAt(p):null;
  if(b=='v'||b=='m'||(b=='p'&&scene=='game'&&(state=='play'||state=='pause'))){touches.set(e.pointerId,b);sync();return}
  if(scene=='title'){titleTap(p);return}
  if(state!='play'){hit.f=true;return}
  if(touch){touches.set(e.pointerId,b);sync()}
});
addEventListener('pointermove',e=>{if(touches.has(e.pointerId)){const o=touches.get(e.pointerId);if('pvm'.includes(o||'x'))return;const b=btnAt(tpos(e));touches.set(e.pointerId,b&&'pvm'.includes(b)?null:b);sync()}});
const pup=e=>{if(touches.delete(e.pointerId))sync()};
addEventListener('pointerup',pup);addEventListener('pointercancel',pup);
addEventListener('contextmenu',e=>e.preventDefault());
