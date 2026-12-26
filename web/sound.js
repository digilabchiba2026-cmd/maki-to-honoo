// 焚き火の音を合成する：低いうなり＋炎のはためき＋細かなはぜ＋ときどき大きな「パン」＋場所の音
const Snd=(()=>{
let ac,master,dry,wet,bed,amb,bedV,crkV,vol={fire:70,amb:70},calmK=0,fadeK=1,ambSrc,on=false,cr=[],loc=0,next=0,storm=0;const R=Math.random,SR=()=>ac.sampleRate;
const buf=(sec,ch,fn)=>{const n=SR()*sec|0,b=ac.createBuffer(ch,n,SR());for(let c=0;c<ch;c++)fn(b.getChannelData(c),n,c);return b};
const loopFix=(d,n)=>{const m=SR()*.4|0;for(let i=0;i<m;i++){const t=i/m;d[i]=d[i]*Math.sqrt(t)+d[n-m+i]*Math.sqrt(1-t)}};
// 2極の共鳴フィルター
const reson=(f,q)=>{const w=2*Math.PI*f/SR(),r=1-w/(2*q),a=2*r*Math.cos(w),b=-r*r,g=(1-r*r)*.5;let y1=0,y2=0;return x=>{const y=g*x+a*y1+b*y2;y2=y1;y1=y;return y}};
const lp=f=>{const k=1-Math.exp(-2*Math.PI*f/SR());let y=0;return x=>y+=k*(x-y)};
const norm=(d,p=1)=>{let m=0;for(const x of d)m=Math.max(m,Math.abs(x));if(m)for(let i=0;i<d.length;i++)d[i]*=p/m};
function fireBed(){return buf(9,2,(d,n)=>{const a=lp(95),a2=lp(140),b=lp(620),c=lp(190),h1=lp(2600),f1=lp(5.5),f2=lp(1.1),f3=lp(12);
 for(let i=0;i<n;i++){const w=R()*2-1,sl=1+f2(R()*2-1)*42,fl=Math.max(0,1+f1(R()*2-1)*40),ft=Math.max(0,1+f3(R()*2-1)*24);const m=b(w);d[i]=a2(a(w))*5.2*fl*sl+(m-c(w))*.62*fl*fl*sl+(w-h1(w))*.034*ft*sl}loopFix(d,n);norm(d,.8)})}
function crackle(big){const f=big?320+R()*700:1300+R()*5200,len=big?.16:.035;return buf(len,1,(d,n)=>{const a=reson(f,big?2.2:1.6+R()*3),b=reson(f*(1.9+R()),3),tau=(big?.011:.0008+R()*.003)*SR();
 for(let i=0;i<n;i++){const e=Math.exp(-i/tau),x=(R()*2-1)*e+(i<3?2.5:0);d[i]=a(x)+b(x)*.6+(i<SR()*.0012?x*.45:0)}norm(d)})}
function place(l){return buf(12,2,(d,n,c)=>{const s=SR();
 if(l==0){const w=lp(420),w2=lp(110),sl=lp(.35);for(let i=0;i<n;i++){const x=R()*2-1;d[i]=(w(x)-w2(x))*.12*Math.max(0,1+sl(R()*2-1)*70)}
  for(const[f,rate,amp,ph]of[[4350,2.6,.03,c*.4],[3900,1.7,.02,.9-c*.3],[5100,3.3,.009,.2]])for(let i=0;i<n;i++){const t=i/s,q=(t*rate/2.6+ph)%1.4,env=q<.5?Math.sin(q/.5*Math.PI)**.6:0;d[i]+=Math.sin(6.2832*f*t)*env*(.5+.5*Math.sin(6.2832*31*t))**3*amp*(c?1:.8)}}
 else if(l==1){const a=lp(700),b=lp(170),g=lp(2400),sl=lp(2);for(let i=0;i<n;i++){const t=i/s,x=R()*2-1,z=(p,o)=>Math.pow(Math.max(0,Math.sin(6.2832*(t/p+o+c*.07))),3);const e=z(4,0)+.7*z(3,.4)+.5*z(6,.1);d[i]=(a(x)-b(x))*(.05+.34*e)*(1+sl(R()*2-1)*25)+(g(x)-a(x))*.05*e*e}}
 else{const a=reson(330,3),b=reson(560,5),sl=lp(.25),s2=lp(.6);for(let i=0;i<n;i++){const x=R()*2-1,e=Math.max(.1,1+sl(R()*2-1)*110);d[i]=a(x)*.4*e+b(x)*.12*e*Math.max(0,1+s2(R()*2-1)*70)}}
 loopFix(d,n)})}
// iPhoneでは、消音スイッチや着信で音の出口が止められ、そのまま戻らないことがある。
// ・再生用アプリとして名乗る（消音スイッチの対象から外れる）
// ・ほぼ無音の音声をずっと流して、その状態を保つ
// ・1秒ごとに見張り、止まっていたら起こす。起きなければ出口ごと作り直す
const cache={},memo=(k,f)=>cache[k]??=f();let keep=null,hid=false,lastT=-1,bad=0,tries=0;
const claim=()=>{try{if(navigator.audioSession&&navigator.audioSession.type!='playback')navigator.audioSession.type='playback'}catch{}};
function keeper(){if(keep)return keep;const n=8000*2,b=new DataView(new ArrayBuffer(44+n*2)),w=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');b.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,16000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,n*2,true);for(let i=0;i<n;i++)b.setInt16(44+i*2,i%2,true);
 keep=new Audio(URL.createObjectURL(new Blob([b.buffer],{type:'audio/wav'})));keep.loop=true;keep.setAttribute('playsinline','');return keep}
function revive(){if(!on||hid)return;claim();const k=keeper();if(k.paused)k.play().catch(()=>{});if(ac&&ac.state!='running')ac.resume().catch(()=>{})}
function rebuild(){const o=ac;ac=null;ambSrc=null;try{o&&o.close().catch(()=>{})}catch{}init();ac.resume().catch(()=>{});master.gain.setTargetAtTime(on?1.5*fadeK:0,ac.currentTime,.2);lastT=-1;bad=0}
setInterval(()=>{if(!on||hid||!ac){lastT=-1;bad=0;return}const t=ac.currentTime,ok=ac.state=='running'&&t>lastT;lastT=t;if(ok&&!keep?.paused){bad=0;tries=0;return}bad++;revive();if(!ok&&bad>=3+tries*4&&tries<6){tries++;rebuild()}},1000);
for(const e of['pointerdown','focus','pageshow'])addEventListener(e,()=>{tries=0;revive()});
function init(){claim();ac=new(self.AudioContext||self.webkitAudioContext)();master=ac.createGain();master.gain.value=0;const cp=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=3;master.connect(cp).connect(ac.destination);
 dry=ac.createGain();dry.connect(master);const cv=ac.createConvolver();cv.buffer=memo('rv',()=>buf(1.1,2,(d,n)=>{const l=lp(2200);for(let i=0;i<n;i++)d[i]=l(R()*2-1)*Math.exp(-i/SR()*5.5)*(i<SR()*.012?0:1);for(let k=0;k<7;k++)d[SR()*(.02+R()*.16)|0]+=(R()-.5)*1.1}));wet=ac.createGain();wet.gain.value=.16;dry.connect(wet).connect(cv).connect(master);
 const s=ac.createBufferSource();s.buffer=memo('bed',fireBed);s.loop=true;s.loopEnd=8.6;bed=ac.createGain();bed.gain.value=0;bedV=ac.createGain();crkV=ac.createGain();s.connect(bed).connect(bedV).connect(master);crkV.connect(dry);s.start();
 if(!cr.length){for(let i=0;i<34;i++)cr.push(crackle(false));for(let i=0;i<8;i++)cr.push(crackle(true))}amb=ac.createGain();amb.connect(master);applyVol(0);setLoc(loc)}
// 音量は0〜100。70が標準で、100で約2倍
function applyVol(t=.08){if(!ac)return;const k=v=>(v/70)**2,c=ac.currentTime;for(const[n,v]of[[bedV,k(vol.fire)],[crkV,k(vol.fire)],[amb,.8*k(vol.amb)]])t?n.gain.setTargetAtTime(v,c,t):n.gain.value=v}
function setLoc(l){loc=l;if(!ac)return;const old=ambSrc,g=ac.createGain(),s=ac.createBufferSource(),t=ac.currentTime;s.buffer=memo('p'+l,()=>place(l));s.loop=true;s.loopEnd=11.6;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+1.5);s.connect(g).connect(amb);s.start();ambSrc={s,g};if(old){old.g.gain.setTargetAtTime(0,t,.4);old.s.stop(t+2)}}
function play(b,vol,pan=0,rate=1,when=0,to=dry){if(!on||!ac)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=vol;s.connect(g);if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p).connect(to)}else g.connect(to);s.start(ac.currentTime+when)}
const hit=(sec,ch)=>on&&play(buf(sec,1,ch),1);
return{get on(){return on},get out(){return[ac,master]},
 // 「音をつける」では出口を作り直す（鳴っているはずなのに聞こえない、を必ず直せるように）
 toggle(v){const was=on;on=v;tries=0;if(v){if(!ac)init();else if(!was)return rebuild(),revive();revive()}else keep?.pause();if(ac){if(v)ac.resume().catch(()=>{});master.gain.setTargetAtTime(v?1.5*fadeK:0,ac.currentTime,.2)}if(!v)setTimeout(()=>{if(!on&&ac)ac.suspend().catch(()=>{})},1500)},
 // おやすみ用：calm=1で突然の音をなくし、fadeで全体をゆっくり小さくする
 night(calm,fade){calmK=calm;fadeK=fade;if(ac)master.gain.setTargetAtTime(on?1.5*fade:0,ac.currentTime,.6)},
 pause(h){hid=h;if(!on||!ac)return;if(h){keep?.pause();ac.suspend().catch(()=>{})}else revive()},
 setLoc,setVol(v){Object.assign(vol,v);applyVol()},get gains(){return[bedV,crkV,amb].map(n=>n.gain.value)},
 tick(dt,heat,gust){if(!on||!ac||ac.state!='running')return 0;bed.gain.setTargetAtTime(.05+heat*.42+gust*.5,ac.currentTime,.12);
  storm=Math.max(0,storm-dt*1.6);if(!calmK&&R()<dt*.28*(.4+heat))storm=1;let pops=0;const rate=(1.2+heat*9)*(1+storm*5)*(1-.45*calmK);let n=rate*dt;while(R()<n--){const v=Math.min(1,.035/Math.pow(R()+.012,.85));play(cr[R()*34|0],calmK?Math.min(v,.22)*.5:v*.55,(R()-.5)*1.1,.7+R()*.8,R()*dt,crkV)}
  if(!calmK&&R()<dt*(.1+heat*.34)){pops=1;play(cr[34+(R()*8|0)],.3+R()*.6,(R()-.5)*.7,.8+R()*.6,0,crkV);for(let i=0;i<5;i++)play(cr[R()*34|0],R()*.35,(R()-.5),.8+R(),.02+R()*.22,crkV)}return pops},
 thud(){hit(.4,(d,n)=>{const a=reson(120,2),b=reson(410,3);for(let i=0;i<n;i++){const x=(R()*2-1)*Math.exp(-i/SR()/.012);d[i]=a(x)*5+b(x)*2}norm(d,.6)})},
 // 斧：木の胴鳴り（低い減衰音）＋刃の食い込み＋繊維の裂ける音。金属音は使わない。fine=重い斧で、低く太い
 chop(split,fine){if(!on)return;const t0=fine?.8:1;
  hit(.75,(d,n)=>{const F=[98,172,268,415,640,960],D=[.075,.06,.045,.03,.018,.010],A=[1,.95,.7,.48,.26,.12],P=F.map(()=>R()*.8),J=F.map(()=>t0*(.96+R()*.08)),l=lp(fine?1000:1500),l2=lp(420),m=reson(1150*t0,2);
   for(let i=0;i<n;i++){const t=i/SR();let y=0;for(let k=0;k<6;k++)y+=A[k]*Math.sin(6.2832*F[k]*J[k]*(1+.22*Math.exp(-t/.012))*t+P[k])*Math.exp(-t/(D[k]*(fine?1.35:1)));const w=R()*2-1;d[i]=y*Math.min(1,t*1500)+l(w)*2.6*Math.exp(-t/.007)+l2(w)*2.4*Math.exp(-t/.035)}
   if(split)for(let g=0;g<26;g++){const at=(.010+.19*Math.pow(g/26,1.35)+R()*.012)*SR()|0,q=reson((650+R()*1500)*t0,2.2),tu=(.0012+R()*.004)*SR(),v=(1.9-g*.055)*(.35+R()*.65),L=tu*7|0;for(let i=0;i<L&&at+i<n;i++)d[at+i]+=q((R()*2-1)*Math.exp(-i/tu))*v*2.2}
   norm(d,fine?1:.9)});
  if(split)for(const w of[.44,.60,.71])play(buf(.32,1,(d,n)=>{const f=(330+R()*190)*t0,q=lp(1500);for(let i=0;i<n;i++){const t=i/SR();d[i]=(Math.sin(6.2832*f*t)*Math.exp(-t/.032)+.55*Math.sin(6.2832*f*1.62*t+1)*Math.exp(-t/.02)+.3*Math.sin(6.2832*f*2.71*t)*Math.exp(-t/.011))*Math.min(1,t*1200)+q(R()*2-1)*Math.exp(-t/.005)}norm(d,w>.7?.13:.32)}),1,(R()-.5)*.8,1,w)},
 // 熾火が割れる音：乾いた小さな「チリ…パキ」。低めで控えめ
 ember(big){if(!on)return;const n0=big?5:2;for(let k=0;k<n0;k++){const f=(big?430:620)+R()*620;play(buf(.07,1,(d,n)=>{const a=reson(f,3.5),b=reson(f*1.7,4);for(let i=0;i<n;i++){const x=(R()*2-1)*Math.exp(-i/SR()/(.0015+(k?0:.002)));d[i]=a(x)*2+b(x)*.8}norm(d)}),(k?.10:.26)*(big?1:.6)*(.5+R()*.5),(R()-.5)*.5,1,k?.03+R()*.5:0,crkV)}},
 blow(){hit(1.3,(d,n)=>{const a=reson(700,1.1),l=lp(3000);for(let i=0;i<n;i++){const t=i/n;d[i]=(a(R()*2-1)*3+l(R()*2-1)*.4)*Math.sin(Math.PI*Math.pow(t,.6))**2}norm(d,.35)})},
 chime(){if(on)[660,880,1175].forEach((f,i)=>play(buf(1.4,1,(d,n)=>{for(let j=0;j<n;j++){const t=j/SR();d[j]=(Math.sin(6.2832*f*t)+.3*Math.sin(6.2832*f*2.76*t)*Math.exp(-t*9))*Math.exp(-t*4)*.11*Math.min(1,t*200)}}),1,0,1,.4+i*.13))}}})();
