// Modo barra: a faixa do programa de computador. A luta roda sozinha e as escolhas aparecem pequenas, com tempo.
{const desk=window.desk,I={
 som:'<path d="M3 8h4l5-4v14l-5-4H3z" fill="currentColor"/><path class="on" d="M15 7q3 4 0 8M18 4.500q5 6.500 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="off" d="M15 8l6 6M21 8l-6 6" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
 abrir:'<path d="M4 13v6h6M18 9V3h-6M4 19l6-6M18 3l-6 6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>',
 cen:'<path d="M2 18l6-9 4 5 3-4 5 8z" fill="currentColor"/><circle cx="16" cy="5.500" r="2.500" fill="currentColor"/>',
 cam:'<path d="M2 7h4l2-3h6l2 3h4v11H2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="11" cy="12" r="3.200" fill="none" stroke="currentColor" stroke-width="2"/>',
 evo:'<path d="M11 3l7 8h-4v7H8v-7H4z" fill="currentColor"/>',
 mais:'<path d="M3 5h16M3 11h16M3 17h16" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>'};
const st=document.createElement('style');st.id='barcss';st.textContent=`
#bar{position:absolute;inset:0;pointer-events:none;font-size:13px;line-height:1.2;z-index:6}
#app.dkb{max-width:none;height:100vh;background:none;box-shadow:none}#app.dkb #stage{min-height:0}
#app.dkb>:not(#stage):not(#bar),#app.dkb #title,#app.dkb #hud,#app:not(.dkb) #bar{display:none!important}
html.dk,html.dk body{background:none!important}
.bp{position:absolute;pointer-events:auto;background:rgba(10,24,62,.84);border:1.5px solid rgba(255,201,60,.55);border-radius:12px;color:#fff}
#bl{left:8px;top:50%;transform:translateY(-50%);width:246px;padding:7px 9px;display:grid;grid-template-columns:54px minmax(0,1fr);gap:3px 9px}
#bl canvas{width:54px;height:54px;grid-row:1/4;background:rgba(255,255,255,.08);border-radius:9px}
#bl b{font:400 16px/1.1 'Lilita One',Nunito;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#bl b i{font-style:normal;color:#ffc93c;margin-left:6px}
.bb{height:9px;border-radius:5px;background:rgba(255,255,255,.16);overflow:hidden;align-self:center}.bb i{display:block;height:100%;width:0;transition:width .2s}
#bat{grid-column:1/3;display:flex;gap:8px;align-items:center;font-weight:800;white-space:nowrap}#bat span:first-child{flex:1;overflow:hidden;text-overflow:ellipsis;color:#cfe0ff}#bat .coin{width:12px;height:12px;border-width:2px;display:inline-block;vertical-align:-1px;margin-right:4px}#bat .ess{width:9px;height:9px;border-width:1.5px;margin:0 5px 0 0}
#br{right:8px;top:50%;transform:translateY(-50%);display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:4px}
#br button{width:32px;height:32px;display:grid;place-items:center;border-radius:8px;color:#dbe7ff}#br button:hover{background:rgba(255,255,255,.16)}#br svg{width:20px;height:20px}#br .no{color:#8b9cc4}#br .no .on,#br button:not(.no) .off{display:none}
#bup{right:86px;top:50%;transform:translateY(-50%);display:grid;grid-auto-flow:column;grid-template-rows:1fr 1fr;grid-auto-columns:max-content;gap:4px;padding:5px}#bup[hidden]{display:none}
#bup button{display:grid;grid-template-columns:32px minmax(0,1fr);gap:0 6px;align-items:center;text-align:left;padding:4px 6px;border-radius:9px;background:rgba(255,255,255,.1);border:1.5px solid rgba(255,201,60,.75);color:#fff;min-height:48px;transition:transform .08s}#bup button:hover{background:rgba(255,201,60,.26)}#bup button:active{transform:scale(.95)}#bup button.no{border-color:transparent;color:#aebbdc}#bup button.no canvas{opacity:.55}
#bup canvas{width:32px;height:32px;grid-row:1/3}#bup b{font:800 12.500px/1.15 Nunito,sans-serif;white-space:nowrap;align-self:end}#bup em{font-style:normal;color:#fff;opacity:.8;margin-right:7px}#bup span{font:800 12.500px/1.15 Nunito,sans-serif;color:#ffd66a;white-space:nowrap;align-self:start}#bup .no span{color:#aebbdc}#bup .coin{width:10px;height:10px;border-width:2px;display:inline-block;vertical-align:-1px;margin-right:3px}#bup .ess{width:8px;height:8px;border-width:1.5px;margin:0 4px 0 0}
#bup .au{grid-template-columns:1fr;text-align:center;border-color:transparent}#bup .au b,#bup .au span{align-self:center}#bup .au.on{border-color:#3fd0c0}#bup .au.on span{color:#6ff0e0}@keyframes ev{30%{background:#ffc93c;color:#2a1a00}}#bup .ok{animation:ev .35s}
#bch{right:92px;top:50%;transform:translateY(-50%);z-index:2;max-width:min(620px,calc(100% - 360px));padding:8px 10px}#bch h4{margin:0 0 6px;font:800 13.500px/1.25 Nunito,sans-serif}#bch h4 em{font:400 15px 'Lilita One',Nunito;color:#ffc93c;margin-right:6px}
#bch div{display:flex;gap:6px}#bch button{flex:1;padding:7px 10px;border-radius:9px;background:rgba(255,255,255,.13);font-weight:800;font-size:13px;text-align:center;border:1.5px solid transparent}#bch button:hover{background:rgba(255,255,255,.25)}#bch button.df{border-color:#ffc93c}
#bch u{display:block;height:3px;border-radius:2px;background:#ffc93c;margin-top:7px;transform-origin:left;animation:bt linear forwards}@keyframes bt{to{transform:scaleX(0)}}
@media(max-height:140px){#bup button{min-height:40px;grid-template-columns:27px minmax(0,1fr)}#bup canvas{width:27px;height:27px}}@media(max-height:112px){#bup{right:104px;padding:3px;gap:2px;grid-auto-columns:max-content}#bup button{min-height:36px;padding:1px 5px;grid-template-columns:23px minmax(0,1fr)}#bup canvas{width:23px;height:23px}#bup b,#bup span{font-size:11.500px}}@media(min-height:210px){.dkb #bup{zoom:1.25}}@media(min-height:280px){.dkb #bup{zoom:1.5}}
@media(min-height:210px){.dkb #bl,.dkb #br,.dkb #bch{zoom:1.25}}@media(min-height:280px){.dkb #bl,.dkb #br,.dkb #bch{zoom:1.5}}
@media(max-height:112px){.dkb #bl{padding:5px 8px;grid-template-columns:42px minmax(0,1fr);gap:2px 8px;width:226px}.dkb #bl canvas{width:42px;height:42px}.dkb #br{grid-template-columns:repeat(3,1fr);gap:1px}.dkb #br button{width:28px;height:28px}.dkb #bch{right:112px;padding:6px 9px}.dkb #bch h4{margin-bottom:4px}.dkb #bch button{padding:4px 9px}}
@media(max-width:760px){.dkb #bl{width:150px;grid-template-columns:minmax(0,1fr)}.dkb #bl canvas,.dkb #bat span:first-child{display:none}.dkb #bat{grid-column:1}.dkb #bch{right:8px;max-width:calc(100% - 180px);z-index:2;background:rgba(10,24,62,.96)}}
#bvo{right:92px;top:50%;transform:translateY(-50%);width:min(470px,calc(100% - 110px));padding:8px 12px;z-index:3;background:rgba(10,24,62,.96)}#bvo[hidden]{display:none}#bvo .vols{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;background:none;padding:0;margin:0}#bvo .vols span{font-size:13px}#bvo .vols input{height:24px}
@media(min-height:210px){.dkb #bvo{zoom:1.25}}@media(min-height:280px){.dkb #bvo{zoom:1.5}}@media(max-height:112px){.dkb #bvo{right:112px}}
#dtop{flex:none;height:36px;display:flex;align-items:center;gap:6px;padding:0 6px 0 12px;background:#0a1430;color:#fff;-webkit-app-region:drag;position:relative;z-index:7;font:400 15px 'Lilita One',Nunito}#dtop span{flex:1}#dtop button{-webkit-app-region:no-drag;padding:6px 12px;border-radius:8px;background:rgba(255,255,255,.14);font:800 13px Nunito,sans-serif}`;
document.head.append(st);
const app=$('app'),el=document.createElement('div');el.id='bar';el.innerHTML=`<div class="bp" id="bl"><canvas width="162" height="162"></canvas><b id="bn"></b><div class="bb"><i id="bh" style="background:#ff5a4e"></i></div><div class="bb" style="height:6px"><i id="bx" style="background:#3fd0c0"></i></div><div id="bat"><span></span><span></span><span></span></div></div><div class="bp" id="bch" hidden></div><div class="bp" id="bup" hidden></div><div class="bp" id="br">${[['abrir','Abrir o jogo completo'],['som','Som'],['cam','Câmera: padrão, média ou longe'],['cen','Mostrar ou esconder o cenário'],['evo','Mostrar ou esconder a evolução'],['mais','Opções']].map(([k,n])=>`<button id="b_${k}" title="${n}" aria-label="${n}"><svg viewBox="0 0 22 22">${I[k]}</svg></button>`).join('')}</div>`;app.append(el);
let bt=0,face='';
const fit=()=>{const w=$('bl').getBoundingClientRect().width;if(w)barW=w};addEventListener('resize',fit);
const marks=()=>{$('b_som').classList.toggle('no',!S.snd&&!S.mus);$('b_cen').classList.toggle('no',!S.cen)};
// A escolha que o jogo faria sozinho: nas atitudes, segue o caminho que o herói já trilha
const auto=()=>{if($('k0'))return $('k0');const o=[...ov.querySelectorAll('.op')];if(o.length){const l=B.Y.a[B.i][5],g=o.find(b=>b.textContent.includes(l)),m=H().m>=0;return o.find(b=>(b==g)==m)||o[0]}return $('a')};
const chooser=()=>{clearTimeout(bt);const q=$('bch');if(!BAR||!paused()){q.hidden=true;return}
 const say=ov.querySelector('.op')?null:ov.querySelector('.say');let sec,h,btn=[];
 if(say){const w=say.querySelector('h3').textContent,t=[...say.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent).join('').trim();h=`<em>${esc(w)}</em>${esc(t)}`;sec=2.4+t.length*.045}
 else{clearInterval(cd);const o=ov.querySelectorAll('.card,.op,.btn'),d=auto(),pk=!!$('k0'),op=!!ov.querySelector('.op'),tt=ov.querySelector('h2'),p=ov.querySelector('p');const sy=ov.querySelector('.say');h=op&&sy?`<em>${esc(sy.querySelector('h3').textContent)}</em>${esc([...sy.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent).join('').trim())}`:tt?`<em>${esc(tt.textContent)}</em>`:'';sec=op?14:pk?9:5;
  btn=[...o].filter(b=>pk||op||b.id=='a').map(b=>{const n=b.querySelector('h3'),x=b.querySelector('p');return{b,t:n?n.childNodes[0].textContent:b.childNodes[0].textContent.replace(/ \\(\\d+\\)$/,''),i:x?x.textContent:'',d:b==d}})}
 q.innerHTML=`<h4>${h}</h4><div></div><u style="animation-duration:${sec}s"></u>`;for(const x of btn){const b=document.createElement('button');b.textContent=x.t;b.title=x.i;if(x.d)b.className='df';b.onclick=()=>x.b.click();q.children[1].append(b)}
 q.hidden=false;bt=setTimeout(()=>{if(BAR&&paused()){if(say)ov.onclick&&ov.onclick();else{const d=auto();d?d.click():hide()}}},sec*1000)};
const show0=show;show=function(...a){show0(...a);if(BAR)setTimeout(chooser)};
window.toBar=on=>{BAR=on?1:0;app.classList.toggle('dkb',!!on);clearTimeout(bt);if(on){if(mode!='fight'){hide();fo=false;S.cls=pv;H();start(act0(pv,H()));spdT()}marks();chooser()}else if(mode=='fight')spawnUI();size();fit();if(desk)desk.mode(on?'bar':'full')};
setInterval(()=>{if(!BAR||mode!='fight')return;if(!paused())$('bch').hidden=true;const h=B.h,q=H(),g=JSON.stringify([S.cls,gear(S.cls)]);
 if(g!=face){face=g;const x=$('bl').querySelector('canvas').getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,162,162);const cvl=S.cls=='cavaleiro',z=cvl?.92:1.2;x.setTransform(z,0,0,z,cvl?78:62,152);drawHero(x,S.cls,{t:1,...gear(S.cls),m:0})}
 $('bn').innerHTML=`${CLS[S.cls].n}<i>Nv ${q.lv}</i>`;$('bh').style.width=h.hp/h.max*100+'%';$('bx').style.width=Math.min(100,q.xp/need(q.lv)*100)+'%';
 const c=$('bat').children;c[0].textContent=`Ato ${B.i+1}: ${$('part').textContent}`;c[1].innerHTML=`<i class="coin"></i>${fmt(S.gold)}`;c[2].innerHTML=`<i class="ess"></i>${S.ess}`},200);
// Melhora sozinho: treino, arma e poderes, sempre o mais barato primeiro
window.autoBuy=()=>{const h=H(),q=['at','hp','at','hp','go'][(S.tr.at+S.tr.hp+S.tr.go)%5],[g,e]=wcost(h.wp),P=Object.keys(h.pw).sort((a,b)=>h.pw[a]-h.pw[b])[0];if(h.wp<WMAX&&g<=cost(q)*1.3&&S.gold>=g&&S.ess>=e)forge();else if(S.gold>=cost(q)){S.gold-=cost(q);S.tr[q]++;refresh()}else if(P)evolve(P)};
setInterval(()=>{if(BAR&&S.abuy&&mode=='fight'&&!paused()&&!B.over)autoBuy()},2500);
const opt=a=>{if(a=='som'){const v=!(S.snd||S.mus);S.snd=S.mus=v;volShow(vo)}if(a=='cen'){S.cen=!S.cen;if(desk)desk.through(false)}if(a=='cam')nextCam();if(a=='abuy')S.abuy=!S.abuy;if(a=='abrir')toBar(0);if(a=='barra')toBar(1);if(a=='salvar')save();marks();save()};
// painel de evolução: treino, arma e poderes com o preço de cada um, sempre à mão no canto
const bu=$('bup');let buk='',bus='';
const evs=()=>{const h=H(),P=PW[S.cls],[g,e]=wcost(h.wp);return[...['at','hp','go'].map(k=>({k,n:TR[k][0],l:S.tr[k],g:cost(k),t:`${TR[k][0]}: +${k=='go'?12:10}% ${TR[k][1]}`,f:()=>{const q=cost(k);if(S.gold<q)return;S.gold-=q;S.tr[k]++;refresh();SFX.buy();save();return 1}})),{k:'w',n:'Arma',l:h.wp,g,e,mx:h.wp>=WMAX,t:wname(wk(S.cls,h),h.wp),f:()=>forge()},...Object.keys(P).filter(k=>h.pw[k]).map(k=>({k:'p_'+k,p:k,n:P[k].n,l:h.pw[k],e:pcost(h.pw[k]),mx:h.pw[k]>=PMAX,t:`${P[k].n}: ${P[k].f(pmul(h.pw[k]),ptier(h.pw[k]))}`,f:()=>evolve(k)}))]};
const buOn=()=>S.bup??innerWidth>=1080,evoUp=()=>{const on=BAR&&mode=='fight'&&buOn();bu.hidden=!on;$('b_evo').classList.toggle('no',!on);if(!on)return;const L=evs(),h=H(),K=S.cls+L.map(x=>x.k)+wtier(h.wp)+ktOf(h.wp)+L.map(x=>x.p?ptier(h.pw[x.p]):'');
 if(K!=buk){buk=K;bus='';bu.innerHTML=L.map(x=>`<button data-k="${x.k}"><canvas width="96" height="96" ${x.p?`data-i="${x.p}" data-l="${ptier(h.pw[x.p])}"`:x.k=='w'?'':`data-tr="${x.k}"`}></canvas><b></b><span></span></button>`).join('')+'<button class="au"><b>Evoluir sozinho</b><span></span></button>';trIcons(bu);icons(bu);const w=bu.querySelector('[data-k=w] canvas');drawItem(w.getContext('2d'),S.cls,{s:'w',r:0,x:{},el:enOf(S.cls,h),km:gear(S.cls).km,lp:gear(S.cls).lp,t:wtier(h.wp),ml:h.ml},96)}
 const Z=JSON.stringify([L.map(x=>[x.n,x.l,x.g,x.e]),S.gold,S.ess,S.abuy]);if(Z==bus)return;bus=Z;for(const x of L){const b=bu.querySelector(`[data-k="${x.k}"]`);b.querySelector('b').textContent=x.n;b.title=x.t;b.querySelector('span').innerHTML=`<em>Nv ${x.l}</em>`+(x.mx?'Máximo':(x.g?`<i class="coin"></i>${fmt(x.g)} `:'')+(x.e?`<i class="ess"></i>${x.e}`:''));b.classList.toggle('no',!!x.mx||S.gold<(x.g||0)||S.ess<(x.e||0))}
 const a=bu.querySelector('.au');a.classList.toggle('on',S.abuy);a.querySelector('span').textContent=S.abuy?'Ligado':'Desligado';a.title='Gasta as moedas e os diamantes sozinho, sempre no mais barato'};
bu.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('au')){S.abuy=!S.abuy;SFX.buy();save();evoUp();return}const k=b.dataset.k,x=evs().find(q=>q.k==k);if(x&&!x.mx&&x.f()){evoUp();const n=bu.querySelector(`[data-k="${k}"]`);n.classList.remove('ok');void n.offsetWidth;n.classList.add('ok')}};
$('b_evo').onclick=()=>{S.bup=!buOn();save();evoUp()};setInterval(evoUp,200);addEventListener('resize',evoUp);
// painel de volume: clique no alto-falante abre; a roda do mouse em cima dele sobe e desce o volume geral
const vo=document.createElement('div');vo.id='bvo';vo.className='bp';vo.hidden=true;vo.innerHTML=volHTML();el.append(vo);volBind(vo,marks);
$('b_som').onclick=e=>{e.stopPropagation();vo.hidden=!vo.hidden;volShow(vo)};$('b_som').title='Volume';
const roda=e=>{e.preventDefault();const l=e.target.closest('#bvo label'),k=l?l.dataset.k:'vg';volPut(k,Math.max(0,Math.min(100,vNow(k)+(e.deltaY<0?5:-5))));vo.hidden=false;volShow(vo);marks();clearTimeout(roda.t);roda.t=setTimeout(save,400)};
$('b_som').addEventListener('wheel',roda,{passive:false});vo.addEventListener('wheel',roda,{passive:false});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#bvo,#b_som'))vo.hidden=true});addEventListener('blur',()=>vo.hidden=true);$('b_cam').onclick=nextCam;$('b_cen').onclick=()=>opt('cen');$('b_abrir').onclick=()=>opt('abrir');$('b_mais').onclick=()=>desk?desk.menu({cen:S.cen,abuy:S.abuy,som:S.snd||S.mus}):opt('abuy');
if(!desk)$('b_mais').hidden=true;
if(desk){document.documentElement.classList.add('dk');desk.on(opt);
 const d=document.createElement('div');d.id='dtop';d.innerHTML='<span>THE GOTOH</span><button id="d_b">Virar barra</button><button id="d_m" aria-label="Minimizar">–</button>';app.prepend(d);$('d_b').onclick=()=>toBar(1);$('d_m').onclick=()=>desk.hide();
 // Sem cenário, o clique passa para o que está atrás da faixa
 let th=false;addEventListener('mousemove',e=>{const v=!!(BAR&&!S.cen&&!e.target.closest('.bp'));if(v!=th){th=v;desk.through(v)}});
 const pl=$('play').onclick;$('play').onclick=()=>{const f=fo;pl();if(!f&&mode=='fight')toBar(1)};
 if(!localStorage.getItem('gotoh.desk')){try{localStorage.setItem('gotoh.desk','1')}catch(e){}S.snd=S.mus=false}
 const h=S.h[S.cls];h&&(h.ck||h.xp||h.lv>1)?toBar(1):desk.mode('full')}
else if(/[?&]bar/.test(location.search))toBar(1)}
