// 薪の質感（樹皮・炭・熾火の割れ目）を画素ごとに作っておく
const Wood=(()=>{
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mx=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const h=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295};
const ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mx(mx(h(i,j),h(i+1,j),u),mx(h(i,j+1),h(i+1,j+1),u),v)};
const fb=(x,y)=>ns(x,y)*.5+ns(x*2.1+5,y*2.1)*.27+ns(x*4.3,y*4.3+9)*.15+ns(x*9,y*9)*.08;
const cell=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let a=9,b=9;for(let m=-1;m<2;m++)for(let n=-1;n<2;n++){const dx=i+m+h(i+m,j+n)-x,dy=j+n+h(i+m+57,j+n)-y,d=Math.sqrt(dx*dx+dy*dy);if(d<a){b=a;a=d}else if(d<b)b=d}return b-a};
const K={twig:[300,26],cedar:[380,66],oak:[380,78],split:[360,74]};
function make(kind,sd){
 const[w,H]=K[kind],mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=H;const o=c.getContext('2d');return[c,o,o.createImageData(w,H)]};
 const[A,ao,a]=mk(),[C,co,c]=mk(),[E,eo,e]=mk(),R=H/2;
 for(let y=0;y<H;y++)for(let x=0;x<w;x++){
  const wob=1+(ns(x/47+sd,3)-.5)*.16,v=(y+.5-R)/(R*.94)/wob,k=(y*w+x)*4;if(Math.abs(v)>=1)continue;
  const cap=R*.42*Math.sqrt(1-v*v),jag=kind=='twig'?0:(ns(y/3+sd,8)-.5)*3;if(x<R*.5-cap+jag||x>w-R*.5+cap-1)continue;
  const th=Math.asin(v),nz=Math.sqrt(1-v*v),u=x/R,ang=th*1.6;
  let r,g,b,hgt;
  if(kind=='oak'){hgt=ss(.3,.68,fb(u*.75+sd,ang*6.4+(fb(u*2,ang*2)-.5)*2.2));const n=fb(u*7,ang*9+sd);const m=hgt*(.55+.6*n);r=mx(40,104,m);g=mx(29,80,m);b=mx(22,60,m)}
  else if(kind=='cedar'){hgt=ss(.25,.7,fb(u*.42+sd,ang*8+(ns(u*1.4,ang*2)-.5)*1.3));const n=fb(u*2.4,ang*15+sd);r=mx(48,150,hgt*(.45+.75*n));g=mx(27,92,hgt*(.45+.75*n));b=mx(18,62,hgt*(.45+.75*n))}
  else if(kind=='split'){const edge=-.12+(ns(u*1.1+sd,1)-.5)*.2;if(v<edge+.55){const gr=fb(u*.35+sd,v*13+(ns(u*.8,v)-.5)*1.2),d=ss(-.03,.05,v-edge);hgt=gr;const m=.74+.5*gr;r=mx(214,170,d)*m;g=mx(162,116,d)*m;b=mx(100,66,d)*m}else{hgt=ss(.28,.62,fb(u*1.1,ang*5));r=mx(28,100,hgt);g=mx(22,80,hgt);b=mx(18,64,hgt)}}
  else{hgt=fb(u*.8+sd,ang*2.4);r=mx(58,128,hgt);g=mx(42,96,hgt);b=mx(32,72,hgt);if(ns(u*1.2,sd)>.86){r*=.6;g*=.6;b*=.6}}
  const sh=(.2+.95*Math.pow(cl(nz*.62-v*.62),.8))*(.8+.3*hgt);
  a.data.set([r*sh,g*sh,b*sh,255],k);
  const sc=kind=='twig'?.9:2.1,q=cell(u*sc+sd+(ns(u*3,ang*3)-.5)*.5,ang*sc*1.25+(ns(u*3+9,ang*3)-.5)*.5),cr=ss(.17,.03,q),n=fb(u*3.4+sd,ang*4),ash=ss(.5,.72,fb(u*1.5+3,ang*2+sd)+(-v)*.14)*(1-cr);
  const cs=.35+.85*cl(nz*.6-v*.6),b0=mx(13+30*n,2,cr)*cs;
  c.data.set([mx(b0*1.15,132*cs*(.6+.6*n),ash*.75),mx(b0,124*cs*(.6+.6*n),ash*.75),mx(b0*.95,118*cs*(.6+.6*n),ash*.75),255],k);
  const pt=ss(.3,.7,fb(u*.8+sd*2,ang*1.1+4)+v*.16),em=cl(cr*1.15+ss(.62,.86,fb(u*5,ang*6+sd))*.55)*pt;
  e.data.set([255,mx(52,176,em*em),mx(8,70,em**3),255*cl(em*1.1)],k)}
 ao.putImageData(a,0,0);co.putImageData(c,0,0);eo.putImageData(e,0,0);
 // 右端の切り口
 if(kind!='twig')for(const[o,cx]of[[ao,0],[co,1]]){const X=w-R*.55;o.save();o.translate(X,R);o.scale(.4,.9);const q=o.createRadialGradient(0,0,0,0,0,R);const p=cx?['#2b2220','#191311','#0c0908']:['#a87446','#d2a26c','#6d472c'];q.addColorStop(0,p[0]);q.addColorStop(.86,p[1]);q.addColorStop(1,p[2]);o.fillStyle=q;o.beginPath();o.arc(0,0,R,0,7);o.fill();
  o.strokeStyle=cx?'rgba(0,0,0,.5)':'rgba(92,52,24,.42)';o.lineWidth=1.3;for(let i=1;i<8;i++){o.beginPath();for(let j=0;j<=24;j++){const t=j/24*Math.PI*2,rr=R*i/8.4*(1+(ns(Math.cos(t)*1.5+i*.2,Math.sin(t)*1.5+sd)-.5)*.2);o.lineTo(Math.cos(t)*rr,Math.sin(t)*rr)}o.stroke()}o.restore()}
 return{fresh:A,char:C,ember:E}}
const T={};for(const k in K)T[k]=[make(k,3.3),make(k,17.7)];
// 切り株や割る薪の上面
function top(s,sd,cut){const c=document.createElement('canvas');c.width=c.height=s;const o=c.getContext('2d'),d=o.createImageData(s,s);
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){const X=(x/s-.5)*2,Y=(y/s-.5)*2,an=Math.atan2(Y,X),r=Math.hypot(X,Y)/(1+(ns(Math.cos(an)*2+sd,Math.sin(an)*2)-.5)*.14);if(r>.98)continue;
  const w=r+(ns(X*2+sd,Y*2)-.5)*.12,ring=.5+.5*Math.sin(w*62),bark=ss(.88,.92,r),ck=ss(.02,.0,Math.abs(Math.sin((an+(ns(r*5,sd)-.5)*.25)*2.5)))*ss(.1,.4,r)*cut,n=fb(X*14+sd,Y*14);
  const m=(.66+.24*ring+.3*(n-.4))*(1-.6*ck)*mx(1,.32,bark);d.data.set([mx(206,150,r)*m,mx(156,104,r)*m,mx(100,64,r)*m,255*ss(.98,.95,r)],(y*s+x)*4)}
 o.putImageData(d,0,0);return c}
// 割れた面：縦にのびる繊維とささくれ
const face=(()=>{const w=130,H=420,c=document.createElement('canvas');c.width=w;c.height=H;const o=c.getContext('2d'),d=o.createImageData(w,H);
 for(let y=0;y<H;y++)for(let x=0;x<w;x++){const X=x+(ns(x/40,y/95)-.5)*26,f=ns(X/2.1,y/120+3),g=ns(X/6.5,y/70+9),b=fb(X/30,y/160),sl=ns((X+1.6)/2.1,y/120+3)-f,kn=Math.hypot((x-84)/15,(y-250)/22),k=ss(1.5,.5,kn);
  const m=(.62+.34*g+.30*(b-.5)+sl*.75)*(1-.5*k)*(ns(X/3,y/38+20)>.84?.74:1);d.data.set([mx(222,176,b*.7)*m,mx(172,122,b*.7)*m,mx(112,72,b*.7)*m,255],(y*w+x)*4)}
 o.putImageData(d,0,0);return c})();
return{face,T,top:top(300,5,1),top2:top(200,11,0),ns,fb}})();
