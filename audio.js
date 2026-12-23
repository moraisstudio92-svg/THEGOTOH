// Som do jogo: tudo é sintetizado na hora, sem arquivos. Efeitos (SFX) e música medieval (MUS)
let CUR={},CH={};
let AC=null,BUS={},NOISE=null,PLK={};const LAST={};let S_ON=()=>true,M_ON=()=>true;
// volumes de 0 a 1: geral, efeitos e música. A curva deixa o controle natural para o ouvido
let VOLS=()=>[1,1,1];const vc=v=>Math.pow(Math.max(0,Math.min(1,v)),1.8);
function volSet(){if(!AC||!BUS.out)return;const[g,f,m]=VOLS().map(vc),t=AC.currentTime,q=(n,v)=>n&&n.gain.setTargetAtTime(v,t,.03);q(BUS.out,.9*g);q(BUS.sfx,.85*f);q(BUS.frev,f);q(BUS.mus,.4*m);q(BUS.mr,.9*m)}
function audioSetup(ctx){AC=ctx;PLK={};CH={};CUR={};const lim=ctx.createDynamicsCompressor();lim.threshold.value=-10;lim.knee.value=8;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.14;const out=ctx.createGain();out.gain.value=.9;lim.connect(out).connect(ctx.destination);
 const g=(v,to)=>{const n=ctx.createGain();n.gain.value=v;n.connect(to);return n};BUS={sfx:g(.85,lim),mus:g(.4,lim)};
 // sala: eco curto de pedra
 const L=ctx.sampleRate*1.5|0,ir=ctx.createBuffer(2,L,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<L;i++){const e=Math.pow(1-i/L,3.2);lp+=((Math.random()*2-1)-lp)*(.55-.4*i/L);d[i]=lp*e}}
 const cv=ctx.createConvolver();cv.buffer=ir;cv.connect(g(.55,lim));BUS.rev=g(1,cv);BUS.frev=g(1,BUS.rev);BUS.out=out;{const[a,b,c]=VOLS().map(vc);out.gain.value=.9*a;BUS.sfx.gain.value=.85*b;BUS.frev.gain.value=b;BUS.mus.gain.value=.4*c}
 const N=ctx.sampleRate*2|0;NOISE=ctx.createBuffer(1,N,ctx.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<N;i++)d[i]=Math.random()*2-1}
const soundUp=()=>{try{if(!AC)audioSetup(new(window.AudioContext||webkitAudioContext)());if(AC.state!='running')AC.resume();MUS.start()}catch(_){}};
for(const e of['pointerdown','touchend','keydown'])addEventListener(e,soundUp);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
const vary=(a,b)=>a+Math.random()*(b-a);
// envelope: sobe em a, cai até o fim em d
function env(v,t,a,d,to,rev){const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(v*.004,t+a+d);g.gain.linearRampToValueAtTime(0,t+a+d+.03);g.connect(to||CUR.sfx||BUS.sfx);if(rev){const r=AC.createGain();r.gain.value=rev;g.connect(r).connect(CUR.rev||BUS.frev)}return g}
function ton(ty,f,f2,d,v,{w=0,a=.003,rev=0,to,vib,fm}={}){const t=AC.currentTime+w,o=AC.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2!=f)o.frequency.exponentialRampToValueAtTime(Math.max(18,f2),t+a+d);if(vib||fm){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=vib?vib[0]:fm[0];lg.gain.setValueAtTime(vib?vib[1]:fm[1],t);if(fm)lg.gain.exponentialRampToValueAtTime(1,t+d);l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+a+d+.05)}o.connect(env(v,t,a,d,to,rev));o.start(t);o.stop(t+a+d+.05)}
function noi(ty,f,f2,q,d,v,{w=0,a=.002,rev=0,to,mid}={}){const t=AC.currentTime+w,s=AC.createBufferSource(),b=AC.createBiquadFilter();s.buffer=NOISE;b.type=ty;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(mid){b.frequency.exponentialRampToValueAtTime(mid,t+(a+d)*.4)}b.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+a+d);s.connect(b).connect(env(v,t,a,d,to,rev));s.start(t,Math.random()*1.5);s.stop(t+a+d+.05)}
const metal=(f,ps,d,v,o={})=>ps.forEach((p,i)=>ton('sine',f*p*vary(.995,1.005),f*p,d*(1-i*.13),v/(1+i*.6),{...o,a:.001}));
// Corda dedilhada (alaúde e harpa)
function pluckBuf(f,bright=.5){const k=f.toFixed(1)+bright;if(PLK[k])return PLK[k];const sr=AC.sampleRate,n=sr*1.7|0,b=AC.createBuffer(1,n,sr),d=b.getChannelData(0),P=sr/f,N=Math.max(2,Math.round(P-.5)),z=new Float32Array(N+2);let lp=0;for(let i=0;i<N;i++){const r=Math.random()*2-1;lp+=(r-lp)*bright;z[i]=lp}let p=0;const damp=Math.pow(.001,1/(f*1.5));for(let i=0;i<n;i++){const a=z[p],q=z[(p+1)%N];d[i]=a;z[p]=(a*.5+q*.5)*damp;p=(p+1)%N}let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]*=(i<40?i/40:1)*Math.min(1,(n-i)/2000)/m;b.tune=f*(N+.5)/sr;return PLK[k]=b}
function pluck(f,v,{w=0,rev=.25,to,bright=.5,pan=0}={}){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=pluckBuf(f,bright);s.playbackRate.value=s.buffer.tune;g.gain.value=v;s.connect(g);let o=g;if(pan&&AC.createStereoPanner){o=AC.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(to||CUR.sfx||BUS.sfx);if(rev){const r=AC.createGain();r.gain.value=rev;g.connect(r).connect(to&&to!=BUS.sfx?BUS.mrev:CUR.rev||BUS.rev)}s.start(AC.currentTime+w)}
const mid=n=>440*Math.pow(2,(n-69)/12);
// ---------- Efeitos ----------
const FXD={ // [intervalo mínimo entre dois iguais, som]
 hit:[.05,()=>{ton('sine',vary(170,200),58,.09,.34);noi('lowpass',1500,280,.8,.07,.3)}],
 crit:[.07,()=>{ton('sine',190,42,.17,.5);noi('lowpass',3200,300,.9,.13,.42,{rev:.12});metal(vary(1500,1750),[1,1.52,2.31],.2,.055,{rev:.2})}],
 hurt:[.09,()=>{ton('triangle',150,62,.13,.3);noi('lowpass',650,180,1,.12,.32)}],
 slash:[.05,(k)=>{const h=k=='cavaleiro'?.62:k=='samurai'?.85:1.25,d=k=='cavaleiro'?.26:k=='samurai'?.19:.12;noi('bandpass',900*h,1500*h,1.1,d,.62,{a:d*.25,mid:5200*h,rev:.12});noi('highpass',5200,8500,.7,d*.7,.1,{a:d*.3});metal(2150*h,[1,1.41,2.27,3.03],d*1.9,.042,{w:d*.32,rev:.3})}],
 thr:[.05,()=>{noi('bandpass',2400,4200,1.6,.1,.4,{a:.02,mid:6400});metal(3900,[1,1.6],.09,.016,{w:.01})}],
 bow:[.06,()=>{ton('triangle',235,120,.13,.3,{fm:[62,70]});noi('bandpass',900,500,2,.05,.3);noi('bandpass',1900,3300,1.3,.2,.27,{w:.02,a:.03,mid:4600})}],
 tiro:[.06,()=>{noi('highpass',1700,3200,.6,.028,.72);noi('lowpass',3800,260,.8,.16,.7,{rev:.3});ton('sine',210,44,.1,.62);ton('square',120,50,.03,.12);noi('bandpass',900,420,1.1,.24,.1,{w:.03,rev:.5})}],
 tpist:[.07,()=>{noi('highpass',2300,4200,.7,.02,.6);noi('lowpass',5200,420,.9,.09,.6,{rev:.22});ton('sine',300,70,.06,.42);metal(3300,[1,1.6],.05,.014,{w:.05})}],
 tdoze:[.12,()=>{noi('highpass',1200,2400,.6,.05,.8);noi('lowpass',2600,110,.8,.42,.95,{rev:.5});ton('sine',150,30,.3,.85);ton('square',78,34,.07,.16);const c=(w,f,v)=>{noi('bandpass',f,f*.65,2.6,.06,v,{w});metal(f*1.2,[1,1.7],.05,.02,{w})};c(.34,1300,.34);c(.47,2000,.38)}],
 tfuz:[.045,()=>{noi('highpass',2800,5200,.6,.018,.7);noi('lowpass',4600,520,.9,.09,.6,{rev:.3});ton('sine',250,62,.06,.42);noi('bandpass',1500,700,1.2,.13,.09,{w:.02,rev:.5})}],
 tak:[.06,()=>{noi('highpass',1300,2600,.6,.032,.78);noi('lowpass',3000,170,.8,.2,.85,{rev:.38});ton('sine',175,40,.13,.72);ton('square',96,42,.04,.15);metal(1500,[1,1.4],.05,.02,{w:.03})}],
 tgira:[.05,()=>{noi('highpass',2100,3600,.6,.018,.5);noi('lowpass',3300,420,.8,.07,.58,{rev:.12});ton('sine',200,72,.05,.4);ton('sawtooth',138,132,.08,.035)}],
 giro0:[.6,()=>{ton('sawtooth',58,190,.5,.05,{rev:.1});noi('bandpass',400,1500,2,.5,.12,{a:.2})}],
 fog:[.07,()=>{noi('bandpass',500,1500,1.2,.34,.5,{a:.05,mid:2600});noi('lowpass',700,240,.8,.2,.3)}],
 rec:[.5,()=>{const c=(w,f,v)=>{noi('bandpass',f,f*.7,3,.035,v,{w});metal(f*1.3,[1,1.7],.05,.025,{w})};c(.06,1500,.42);c(.1,900,.3);c(.62,1100,.4);c(.66,2100,.4);c(1,2600,.36);c(1.09,1700,.48)}],
 boom:[.09,()=>{ton('sine',118,27,.62,.85);noi('lowpass',2600,75,.7,.75,.85,{rev:.5});noi('highpass',2600,4200,.6,.05,.42);noi('bandpass',420,130,.9,.5,.4,{w:.02});for(let i=0;i<6;i++)noi('bandpass',vary(900,2600),500,3,.03,.13,{w:vary(.14,.6)})}],
 coin:[.075,()=>{const f=vary(2300,2700);metal(f,[1,1.48,2.09,2.74],.2,.1,{rev:.14});metal(f*1.19,[1,1.48,2.09],.27,.085,{w:.065,rev:.18});noi('highpass',7000,9000,.7,.015,.08)}],
 die:[.05,()=>{ton('sine',vary(240,300),vary(720,860),.09,.26);noi('bandpass',700,2100,2.4,.09,.24);ton('sine',520,190,.11,.13,{w:.07})}],
 dodge:[.08,()=>noi('bandpass',1300,1700,1.4,.17,.3,{a:.04,mid:4300})],
 block:[.06,()=>{metal(520,[1,2.14,3.37,4.9],.36,.15,{rev:.22});noi('bandpass',1900,900,1.4,.05,.46);ton('sine',165,80,.09,.34)}],
 gal:[.2,()=>{for(const[w,f]of[[0,820],[.075,640],[.17,860],[.25,600]]){noi('bandpass',f,f*.7,5,.05,.75,{w});ton('sine',f*.36,f*.19,.06,.3,{w})}}],
 orb:[.06,()=>{ton('sine',620,1180,.2,.13,{fm:[930,260],rev:.35});ton('triangle',1240,2300,.16,.045,{w:.02,rev:.4});noi('bandpass',2400,5200,2,.18,.12,{a:.04})}],
 alma:[.06,()=>{ton('sawtooth',330,150,.26,.06,{vib:[17,34],rev:.4});ton('sine',500,235,.3,.15,{vib:[9,42],rev:.4});noi('bandpass',760,1500,5,.26,.17,{a:.07,rev:.3})}],
 fib:[.05,()=>{ton('sawtooth',vary(1500,1750),520,.075,.055,{fm:[210,520]});ton('sine',2700,1050,.07,.075);noi('highpass',4200,6500,.7,.045,.085)}],
 zap:[.07,()=>{for(let i=0;i<5;i++)noi('bandpass',vary(1800,6200),1200,1.4,vary(.02,.05),.46,{w:i*.032+vary(0,.015),rev:.2});ton('sawtooth',96,58,.22,.17,{fm:[71,90]});noi('lowpass',900,110,.8,.34,.32,{w:.03,rev:.4})}],
 ice:[.15,()=>{for(let i=0;i<9;i++)metal(vary(2100,5200),[1,1.51],vary(.14,.4),.046,{w:i*.035+vary(0,.02),rev:.4});noi('highpass',4500,2600,.8,.3,.16,{a:.02,rev:.3});noi('bandpass',3100,1500,4,.07,.32)}],
 luz:[.3,()=>{[587.3,740,880,1174.7].forEach((f,i)=>ton('sine',f,f,.95,.085,{a:.09+i*.03,rev:.7,vib:[5.2,4]}));ton('triangle',293.7,293.7,.8,.07,{a:.12,rev:.5});metal(2349,[1,1.5,2.01],.6,.022,{w:.16,rev:.6})}],
 // voz sintetizada: garganta áspera com formantes de "AAAH"
 grito:[.6,(k)=>{const f=k=='samurai'?1:1.1;for(const[w,d,a,b]of[[0,.35,118,205],[.3,1.15,205,132]]){ton('sawtooth',a*f,b*f,d,.22,{w,a:.05,vib:[27,16],rev:.35});ton('square',a*f*1.01,b*f*1.01,d,.08,{w,a:.05,vib:[31,12]});ton('sawtooth',a*f*.5,b*f*.5,d,.16,{w,a:.05,vib:[19,8]})}noi('bandpass',760,900,5,1.35,.75,{a:.09,mid:1050,rev:.35});noi('bandpass',1250,1350,6,1.3,.45,{a:.09,mid:1700,rev:.3});noi('bandpass',2600,2500,4,1.1,.2,{a:.1,mid:3100});noi('lowpass',420,160,1,.9,.4,{a:.04})}],
 brado:[.5,(k)=>{const f=k=='cavaleiro'||k=='bruxo'?.85:1.15;ton('sawtooth',150*f,235*f,.18,.15,{a:.03,vib:[29,14],rev:.3});ton('sawtooth',235*f,150*f,.5,.15,{w:.16,a:.02,vib:[26,16],rev:.3});ton('square',118*f,76*f,.5,.06,{w:.16,a:.02,vib:[22,8]});noi('bandpass',800,850,5,.62,.5,{a:.05,mid:1080,rev:.3});noi('bandpass',1300,1300,6,.6,.3,{a:.05,mid:1650})}],
 pw:[.12,()=>{noi('bandpass',280,900,1.1,.34,.42,{a:.13,mid:2800,rev:.25});ton('sine',72,160,.24,.3,{a:.1});ton('triangle',392,784,.22,.085,{w:.06,rev:.4});metal(1568,[1,1.5,2],.34,.035,{w:.2,rev:.5})}],
 lvl:[.3,()=>[62,66,69,74,78,81,86].forEach((n,i)=>pluck(mid(n),.36,{w:i*.062,rev:.5,bright:.75}))],
 win:[.3,()=>[[62,0],[69,.12],[74,.24],[78,.36],[81,.48],[86,.72]].forEach(([n,w])=>{pluck(mid(n),.36,{w,rev:.5,bright:.8});ton('triangle',mid(n),mid(n),.4,.05,{w,a:.03,rev:.4})})],
 lose:[.4,()=>[[69,0],[65,.24],[62,.48],[57,.78]].forEach(([n,w])=>{pluck(mid(n),.42,{w,rev:.6,bright:.35});ton('sine',mid(n-12),mid(n-12),.5,.12,{w,a:.02})})],
 buy:[.05,()=>{noi('bandpass',1500,900,3,.025,.3);pluck(mid(81),.18,{rev:.15,bright:.6})}],
 forge:[.08,()=>{metal(815,[1,1.93,3.52,5.3,6.9],1,.15,{rev:.4});noi('highpass',2700,5200,.8,.035,.5);ton('sine',200,85,.08,.4)}],
 dark:[1,()=>{ton('sawtooth',55,41,1.5,.12,{a:.16,vib:[6,3],rev:.4});ton('sawtooth',77.8,58,1.4,.09,{a:.2,rev:.4});noi('lowpass',420,110,2,1.3,.44,{a:.18,rev:.4});ton('sine',46,31,1.2,.42,{a:.08})}],
 pet:[.15,(k)=>{if(k=='drone'){ton('sawtooth',150,235,.32,.05,{vib:[38,16]});ton('square',1180,1180,.05,.035,{w:.02});ton('square',1180,1180,.05,.035,{w:.13});return}if(k=='cachorro')for(const w of[0,.15]){ton('sawtooth',470,215,.085,.17,{w,fm:[118,120]});noi('bandpass',1050,620,2.4,.08,.42,{w})}
  else if(k=='gato'){ton('sawtooth',560,470,.34,.05,{a:.07,vib:[7,16]});ton('triangle',680,930,.17,.14,{a:.05});ton('triangle',930,540,.24,.12,{w:.17,a:.02})}
  else if(k=='gaviao'){ton('sawtooth',2350,1500,.36,.062,{a:.02,vib:[36,130],rev:.4});ton('sine',2900,1850,.34,.06,{a:.02,vib:[36,110],rev:.4})}
  else if(k=='morcego')for(let i=0;i<4;i++)ton('sine',vary(4300,5400),3300,.035,.09,{w:i*.05})
  else if(k=='tartaruga'){noi('bandpass',480,320,4,.08,.8);ton('sine',185,125,.12,.34);metal(950,[1,1.5],.4,.028,{w:.05,rev:.5})}
  else if(k=='coelho'){for(let i=0;i<4;i++)noi('bandpass',vary(500,850),380,2,.055,.44,{w:i*.075});ton('sine',900,1500,.07,.1,{w:.3})}
  else{noi('highpass',4600,6400,.8,.34,.25,{a:.05});noi('bandpass',6200,7400,2,.3,.16,{a:.04})}}]};
// Volume de cada efeito, calibrado pela medição do pico
const VOL=/*VOL*/{"fog": 1.4, "hit": 3.29, "crit": 3.08, "hurt": 3.23, "thr": 1.79, "bow": 2.59, "tiro": 1.69, "tpist": 1.75, "tdoze": 1.5, "tfuz": 1.75, "tak": 1.6, "tgira": 1.6, "giro0": 1.6, "rec": 1.49, "boom": 2.09, "coin": 1.58, "die": 1.58, "dodge": 1.55, "block": 2.71, "gal": 1.09, "orb": 3.11, "alma": 2.91, "fib": 3.37, "zap": 1.65, "ice": 2.2, "luz": 0.94, "pw": 0.97, "lvl": 0.93, "win": 0.98, "lose": 0.75, "buy": 2.96, "forge": 1.57, "dark": 0.83, "slash_samurai": 1.36, "slash_ninja": 1.32, "slash_cavaleiro": 1.6, "pet_cachorro": 1.36, "pet_gato": 1.77, "pet_gaviao": 3.49, "pet_morcego": 1.27, "pet_tartaruga": 3.62, "pet_coelho": 2.08, "pet_cobra": 0.49}/*FIM*/;
function fxPlay(k,x){const id=x&&VOL[k+'_'+x]?k+'_'+x:k;if(!CH[id]){const a=AC.createGain(),b=AC.createGain();a.gain.value=b.gain.value=VOL[id]||1;a.connect(BUS.sfx);b.connect(BUS.frev);CH[id]={sfx:a,rev:b}}CUR=CH[id];try{FXD[k][1](x)}finally{CUR={}}}
const SFX={};for(const k in FXD)SFX[k]=x=>{if(!AC||!S_ON()||AC.state!='running'&&!AC.startRendering)return;const t=performance.now()/1000;if(!AC.startRendering&&t-(LAST[k]||-9)<FXD[k][0])return;LAST[k]=t;try{fxPlay(k,x)}catch(_){}};
// ---------- Música: dança lenta em ré dórico, compasso 6/8 ----------
const MUS={on:0,step:0,next:0,war:0,
 ch:{Dm:[50,57,62,65,69],C:[48,55,60,64,67],Am:[45,52,57,60,64],F:[53,57,60,65,69],G:[43,50,55,59,62]},
 A:{c:['Dm','C','Dm','Am','F','C','Am','Dm'],m:[74,0,76,77,0,76,72,0,74,76,0,0,77,0,79,81,0,79,76,0,0,72,76,-1,77,0,76,74,0,72,76,0,74,72,0,69,74,0,72,69,0,72,74,0,0,0,-1,-1]},
 B:{c:['F','C','G','Am','F','C','Am','Dm'],m:[81,0,79,77,0,81,79,0,77,76,0,0,79,0,83,81,0,79,81,0,0,0,76,-1,84,0,83,81,0,79,79,0,76,72,0,74,76,0,74,72,0,71,74,0,0,0,-1,-1]},
 form:[['A',0],['A',1],['B',1],['A',2],['B',3],['A',1],['A',0],['B',2]], // 0 só alaúde, 1 flauta, 2 harpa, 3 flauta com harpa
 start(){if(this.on||!AC)return;this.on=1;this.bus=AC.createGain();this.bus.gain.value=0;this.bus.connect(BUS.mus);const r=AC.createGain();r.gain.value=.9*vc(VOLS()[2]);r.connect(BUS.rev);BUS.mr=r;BUS.mrev=AC.createGain();BUS.mrev.gain.value=0;BUS.mrev.connect(r);this.next=AC.currentTime+.15;setInterval(()=>this.tick(),90)},
 tick(){if(!AC||AC.state!='running')return;const v=M_ON()?1:0,t=AC.currentTime;this.bus.gain.setTargetAtTime(v,t,.5);BUS.mrev.gain.setTargetAtTime(v*.5,t,.5);if(this.next<t)this.next=t+.06;while(this.next<t+.35){if(v)this.play(this.step,this.next-t);this.step=(this.step+1)%(this.form.length*48);this.next+=.262}},
 play(s,w){const[sec,mode]=this.form[Math.floor(s/48)],P=this[sec],i=s%48,b=Math.floor(i/6),e=i%6,C=this.ch[P.c[b]],to=this.bus,h=vary(0,.012),L=(n,v,p)=>pluck(mid(n),v*vary(.88,1.08),{w:w+h,to,rev:.3,bright:.34,pan:p});
  const pat=[0,2,3,1,3,4];L(C[pat[e]],e==0?.3:e==3?.23:.16,-.25);if(e==0)L(C[0]-(C[0]>49?12:0),.17,-.1);
  let n=P.m[i];if(n>0){let d=1;while(i+d<48&&P.m[i+d]==0)d++;const D=d*.262;if(mode==1||mode==3)this.flute(n,D,w);if(mode==2)pluck(mid(n),.27,{w:w+h,to,rev:.5,bright:.8,pan:.3});if(mode==3&&e%3==0)pluck(mid(n+(this.third(n))),.12,{w:w+.02,to,rev:.5,bright:.8,pan:.35})}
  if(e==0&&b%2==0)for(const[f,v]of[[50,.05],[57,.032]])ton('triangle',mid(f),mid(f),2.6,v,{w,a:.7,to});
  if(this.war){if(e==0)this.drum(w,1);if(e==3)this.drum(w,.55);if(e==5&&b%2)this.drum(w,.34);if(mode&&(e==2||e==5))noi('highpass',6800,8200,.7,.045,.022,{w,to})}},
 third(n){return[0,3,2,5].includes((n-62)%12)?-3:-4},
 flute(n,D,w){const f=mid(n),t=AC.currentTime+w,g=AC.createGain(),A=.05,R=.09;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.105,t+A);g.gain.setTargetAtTime(.08,t+A,.12);g.gain.setTargetAtTime(.0001,t+Math.max(A,D-R),R*.5);g.connect(this.bus);const r=AC.createGain();r.gain.value=.55;g.connect(r).connect(BUS.mrev);
  const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=4.9;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+.35);l.connect(lg);for(const[m,v]of[[1,1],[2,.2],[3,.07]]){const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(f*m*.992,t);o.frequency.linearRampToValueAtTime(f*m,t+.045);og.gain.value=v;lg.connect(o.frequency);o.connect(og).connect(g);o.start(t);o.stop(t+D+.4)}l.start(t);l.stop(t+D+.4);noi('bandpass',f*2,f*2,2.5,.07,.02,{w,a:.01,to:this.bus})},
 drum(w,v){ton('sine',108,62,.2,.26*v,{w,to:this.bus});noi('lowpass',800,250,.8,.05,.13*v,{w,to:this.bus})}};
