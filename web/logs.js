// 薪を立体として計算する。生木と炭の2状態それぞれで形・色・割れ目を一度だけ求め、光の向き違いの絵を作り置きする
const Logs=(()=>{
const k=glKit(8,8,{preserveDrawingBuffer:true});if(!k)return null;const{gl,prog,tri,c}=k;
const G=`uniform vec2 lo,hi;uniform float kind,sd,ch,pose,hl;
 float vor(vec2 p,out float idn){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;idn=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),q=g+vec2(h1(i+g),h1(i+g+37.))*.86-f;float d=dot(q,q);if(d<a){b=a;a=d;idn=h1(i+g+11.);}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
 float knot(vec2 u,float j,out float e){vec2 c=vec2((h1(vec2(sd,j))-.5)*hl*1.3,(h1(vec2(j,sd+3.))-.3)*1.5);vec2 q=(u-c)*vec2(1.,1.25);float d=length(q);e=d;return exp(-d*d*(9.+8.*h1(vec2(j,sd+8.))));}
 // 樹皮の高さ 0..1
 float bark(vec2 u,out float f){float n;if(kind<.5){f=fb(vec2(u.x*.7+sd,u.y*3.));return f*.5+.5*smoothstep(.5,.56,ns(vec2(u.x*.9,sd)));}
  if(kind<1.5){vec2 w=vec2(u.x*.34+sd,u.y*5.2+(fb(u*vec2(.5,1.3)+sd)-.5)*3.2);n=fb(w);f=fb(vec2(u.x*1.7+sd,u.y*17.));float st=smoothstep(.33,.56,n);return st*.72+.28*f;}
  vec2 w=vec2(u.x*.95+sd,u.y*2.5);w+=(vec2(fb(u*1.3+sd),fb(u*1.3+9.+sd))-.5)*1.5;float id1,v=vor(w*vec2(1.,1.15),id1);f=fb(u*vec2(5.,9.)+sd);float pl=smoothstep(.02,.34,v);return pl*(.62+.22*id1)+.24*f;}
 float fqs(){return pose<1.5?1.:hl<.8?2.6:1.55;}
 float board(vec3 p,out float mt,out vec2 uv,out float cr){float x=p.x,y=p.y;
  float top=.93+(fb(vec2(x*.8+sd,2.))-.5)*.26,bot=-.93+(fb(vec2(x*.8+sd,7.))-.5)*.26,ed=max(y-top,bot-y),en=abs(x+(y*.03))-hl+(ns(vec2(y*9.,sign(x)*3.+sd))-.5)*.035;
  vec2 kc=(p.xy-vec2(hl*.74,.44))*vec2(1.,1.5);float kd=length(kc),pull=.55*exp(-kd*kd*7.);float g=y*2.1+(fb(vec2(x*.32+sd,y*.9))-.5)*2.3+pull*sign(kc.y);uv=vec2(g,kd);
  float line=.5+.5*sin(g*17.+ns(vec2(x*.8,g*3.))*2.),fi=ns(vec2(x*1.6,y*62.+ns(vec2(x*2.,y*5.))*3.));cr=line;
  float ck=smoothstep(.030,.0,abs(y+.20+(ns(vec2(x*2.2,sd))-.5)*.16))*smoothstep(hl*.50,hl*1.02,-x)+smoothstep(.022,.0,abs(y-.33+(ns(vec2(x*2.5,sd+4.))-.5)*.14))*smoothstep(hl*.62,hl*1.02,x);
  float th=.15-.020*line-.012*fi-.012*ns(vec2(x*13.+y*2.5,1.))-ck*.13;mt=3.;if(ck>.25)mt=4.;
  float f,b=bark(vec2(x*1.5,y*3.),f);float rim=smoothstep(-.13,-.02,ed+(b-.5)*.05);if(rim>.5)mt=0.;th+=rim*(.05*b-.035);
  float d=max(max(ed-.03*b,en),abs(p.z)-th);return d*.8;}
 float shape(vec3 p,out float mt,out vec2 uv,out float cr){if(kind>3.5)return board(p,mt,uv,cr);
  float s=p.x;p.y+=(ns(vec2(s*(kind<.5?.22:.20)+sd,3.))-.5)*(kind<.5?2.6:.42)*(pose>1.5?0.:1.);p.z+=(ns(vec2(s*.24+sd,8.))-.5)*(kind<.5?1.8:.3)*(pose>1.5?0.:1.);
  float R=1.+(ns(vec2(s*.45+sd,1.))-.5)*.24;if(kind<.5)R*=mix(1.12,.62,smoothstep(-hl,hl,s));if(pose>.5&&pose<1.5)R*=1.-.028*(hl-s);if(pose>1.5)R*=1.-.012*s/hl+.05*smoothstep(-.4*hl,-hl,s);
  float a=atan(p.y-p.z,p.y+p.z);float r=length(p.yz)*(1.+.05*cos(a*2.+sd));uv=vec2(s,a);float f,b=bark(uv*fqs(),f),amp=(kind<.5?.05:kind<1.5?.10:.19)/fqs();
  float e1,e2,kn=0.;if(pose<1.5&&kind>.5){float k1=knot(uv,1.,e1),k2=knot(uv,2.,e2);kn=k1*.20*(1.-.7*exp(-e1*e1*70.))+k2*.15*(1.-.7*exp(-e2*e2*80.));}
  float d=r-R*(1.-amp)-amp*b-kn;mt=0.;cr=1.-b;
  if(kind<.5){float bx=(h1(vec2(sd,5.))-.5)*hl;vec3 q=p-vec3(bx,0,0);float t=clamp(dot(q,vec3(.62,.72,.30)),0.,1.9);float st=length(q-vec3(.62,.72,.30)*t)-.42+.09*t;d=min(d,st);}
  // 割った面
  if(kind>2.5){vec3 q=p;float fi=fb(vec2(s*.5+sd,q.y*9.+q.z*3.+(ns(vec2(s*.6,q.y*2.))-.5)*1.4)),fs=ns(vec2(s*.8,q.y*31.+sd));float d1=dot(q.yz,normalize(vec2(.50,.87)))-.10+(ns(vec2(s*.42+sd,2.))-.5)*.30-fi*.13-fs*.035;if(d1>d){d=d1;mt=2.;cr=1.-fi;}
   float d2=dot(q.yz,normalize(vec2(.80,-.60)))-.46+(ns(vec2(s*.4+sd,6.))-.5)*.2-fi*.09;if(d2>d){d=d2;mt=2.;cr=1.-fi;}}
  // 切り口（のこ目つき、少し斜め）
  float tl=(p.y*(h1(vec2(sd,21.))-.5)+p.z*(h1(vec2(sd,22.))-.5))*.16,en=abs(s+tl)-hl;float an=atan(p.z,p.y),rk=abs(sin(an*2.5+sd+(ns(vec2(r*3.,sd))-.5)*1.2));float ck=smoothstep(.10,.0,rk*r)*smoothstep(.1,.35,r)*(pose>1.5?.03:.07);en+=ck*(ch>.5?1.8:1.)+(kind<.5?0.:(fb(p.yz*7.+sd)-.5)*.03);if(en>d-.02){float o=d;d=max(d,en);if(en>o){mt=1.;uv=p.yz;cr=ck*(pose>1.5?22.:12.);}}
  if(ch>.5){float iv;vec2 cu=mt>.5&&mt<1.5?p.yz*2.4:vec2(s*1.75,a*(kind<.5?1.2:2.5));cu+=(vec2(fb(cu*.9+sd),fb(cu*.9+sd+5.))-.5)*.85;float v=vor(cu+sd,iv);float g=smoothstep(.20,.0,v);d+=.03+g*.115-(iv-.5)*.075+(fb(cu*4.)-.5)*.045;cr=g;}
  return d;}
 vec3 toL(vec3 q){return pose<.5||pose>2.5?q:pose<1.5?vec3(q.z+hl,q.y,-q.x):vec3(q.y-hl*0.,-q.x,q.z);}
 float map(vec3 q){float m,cr;vec2 u;return shape(toL(q),m,u,cr);}`;
const pg=prog(`layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;`+G+`
 mat2 ro(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 void main(){vec2 s=mix(lo,hi,v);vec3 p=vec3(s,8.),d=vec3(0,0,-1.);float pit=pose<.5?-.20:pose<1.5?-.25:pose<2.5?-.30:-.07,yaw=pose<.5?.26:0.;
  if(pose>.5&&pose<1.5)p.z=4.;p.yz=ro(-pit)*p.yz;d.yz=ro(-pit)*d.yz;p.xz=ro(yaw)*p.xz;d.xz=ro(yaw)*d.xz;
  float t=0.,hit=0.;vec3 q;for(int i=0;i<110;i++){q=p+d*t;float e=map(q);if(e<.006){hit=1.;break;}t+=e*.62;if(t>22.)break;}
  if(hit<.5){o=vec4(0);o1=vec4(0);o2=vec4(0);return;}
  float e=.012;vec3 n=normalize(vec3(map(q+vec3(e,0,0))-map(q-vec3(e,0,0)),map(q+vec3(0,e,0))-map(q-vec3(0,e,0)),map(q+vec3(0,0,e))-map(q-vec3(0,0,e))));
  float ao=0.,w=.5;for(int i=1;i<5;i++){float r=.075*float(i);ao+=w*max(r-map(q+n*r),0.);w*=.7;}ao=clamp(1.-ao*3.4,.08,1.);
  float m,cr;vec2 u;vec3 L=toL(q);shape(L,m,u,cr);vec3 al;float sp=.12,em=0.,f;vec2 cu=vec2(L.x,atan(L.y-L.z,L.y+L.z));
  cu*=fqs();float b=bark(cu,f),big=fb(cu*vec2(.6,.8)+sd*2.),fine=ns(cu*vec2(9.,38.)+sd),spk=fb(cu*vec2(13.,15.)+sd);
  if(ch<.5){
   if(m<.5){
    if(kind>3.5){al=mix(vec3(.05,.034,.024),vec3(.24,.17,.115),fb(L.xy*vec2(6.,13.)))*(.7+.5*spk);}
    else if(kind<.5){al=mix(vec3(.125,.088,.062),vec3(.31,.245,.185),f)*(.75+.5*spk);al=mix(al,vec3(.36,.34,.29),smoothstep(.6,.74,fb(cu*vec2(2.4,3.)+4.))*.5);}
    else if(kind<1.5){al=mix(vec3(.070,.036,.022),mix(vec3(.30,.165,.10),vec3(.36,.25,.18),big),b*(.7+.5*f));al*=.72+.55*fine;al=mix(al,vec3(.46,.24,.12),smoothstep(.70,.80,big)*.5);}
    else{al=mix(vec3(.042,.031,.023),mix(vec3(.21,.165,.128),vec3(.30,.265,.225),big),smoothstep(.12,.85,b));al*=.66+.7*spk;al=mix(al,vec3(.33,.36,.26)*(.6+.6*spk),smoothstep(.60,.72,fb(cu*vec2(1.5,1.8)+sd*5.))*smoothstep(.4,.7,b)*.42);}}
   else if(m<1.5){float r=length(u)*(1.+(ns(u*1.4+sd)-.5)*.16),wv=r+(ns(u*2.2+sd)-.5)*.10,rg=.5+.5*sin(wv*mix(46.,60.,ns(vec2(r*5.,sd))));rg=pow(rg,1.7);
     al=mix(kind<1.5?vec3(.60,.33,.19):vec3(.44,.29,.165),vec3(.70,.53,.33),smoothstep(.45,.72,r));al*=.80-.26*rg*(.5+.6*ns(vec2(r*9.,sd)));al*=.82+.36*ns(vec2(u.x*5.+u.y*46.,u.y*4.));al*=mix(1.,.80+.3*fb(u*3.),.8);al*=1.-.75*clamp(cr,0.,1.);al=mix(al,vec3(.09,.058,.038),smoothstep(.86,.93,r));sp=.08;}
   else if(m>2.5){float fi=ns(vec2(L.x*1.6,L.y*62.+ns(vec2(L.x*2.,L.y*5.))*3.)),pr=ns(vec2(L.x*7.,L.y*120.)),bl=fb(L.xy*vec2(.8,1.6)+sd);
     al=mix(vec3(.43,.265,.135),vec3(.67,.475,.285),smoothstep(.15,.95,cr)*.75+.25*bl)*(.80+.22*fi)*(.86+.2*bl);al*=1.-.35*smoothstep(.72,.95,pr);float kn=smoothstep(.20,.10,u.y);al=mix(al,vec3(.17,.082,.040)*(.7+.6*sin(u.y*120.)*.5+.3),kn);al=mix(al,al*vec3(.62,.60,.62),smoothstep(.55,.78,fb(L.xy*1.7+sd*3.))*.55);if(m>3.5)al*=.13;sp=.09;}
   else{float g=ns(vec2(L.x*1.1+sd,L.y*44.+L.z*12.)),g2=fb(vec2(L.x*.5+sd,L.y*8.+L.z*3.));al=mix(vec3(.50,.32,.17),vec3(.66,.49,.30),1.-cr)*(.70+.30*g+.28*(g2-.5));al=mix(al,vec3(.42,.22,.11),smoothstep(.62,.80,fb(vec2(L.x*.7+sd,L.y*2.)))*.4);sp=.10;}
  }else{float iv;float as=fb(cu*vec2(1.3,1.7)+sd*3.),up=n.y;float g=cr;
   al=mix(vec3(.016,.014,.014),vec3(.050,.045,.044),spk)*(1.-.7*g);sp=.20*(1.-g)*(.4+.8*fine);
   float ash=smoothstep(.50,.76,as+up*.16+(spk-.5)*.35)*(1.-g*.75);al=mix(al,mix(vec3(.15,.143,.14),vec3(.40,.385,.37),spk),ash*.72);sp*=1.-ash;
   float zone=fb(cu*vec2(.62,.8)+sd*7.)-up*.17+smoothstep(hl*.72,hl,abs(L.x))*.10,pt=smoothstep(.47,.72,zone),hot=smoothstep(.50,.80,fb(cu*vec2(2.1,3.)+sd))*smoothstep(.56,.76,zone);float th=pow(g,1.7);em=clamp(th*(.07+.95*pt)*(.35+.9*ns(cu*vec2(3.,4.)+2.))+hot*.62*(1.-ash)*(.6+.6*spk),0.,1.);if(m>.5&&m<1.5)em*=.75;}
  o=vec4(n*.5+.5,1.);o1=vec4(sqrt(clamp(al,0.,1.)),1.);o2=vec4(ao,sp,em,1.);}`);
// 光：0=月明かり 1=奥の火（ふちが光る） 2=手前から照らす火 3=下（内側）からの火 4=熾火そのもの
const pl=prog(`uniform sampler2D a,b,d;uniform vec2 px;uniform float mode;
 vec4 one(vec2 q){vec4 A=texture(a,q);if(A.a<.5)return vec4(0);vec3 n=normalize(A.xyz*2.-1.),al=texture(b,q).rgb;al*=al;vec3 m=texture(d,q).rgb;vec3 V=vec3(0,0,1),c;
  if(mode<.5){c=al*(vec3(.011,.013,.019)*(.5+.5*n.y)+vec3(.024,.028,.040)*max(dot(n,normalize(vec3(-.4,.75,.52))),0.))+m.y*vec3(.02,.024,.036)*pow(max(dot(n,normalize(vec3(-.25,.45,.9))),0.),22.);c*=m.x;}
  else if(mode<3.5){vec3 L=mode<1.5?normalize(vec3(.05,.80,-.42)):mode<2.5?normalize(vec3(.12,.05,.95)):normalize(vec3(.10,-.88,.38));float w=mode<1.5?.05:.08;float nl=max((dot(n,L)+w)/(1.+w),0.);vec3 H=normalize(L+V);
   vec3 fc=vec3(1.,.44,.145);c=al*fc*nl*(mode<1.5?3.3:mode<2.5?1.9:2.9)*mix(m.x,1.,.12)+fc*m.y*pow(max(dot(n,H),0.),26.)*nl*1.3;}
  else{float e=m.z;c=vec3(1.7,.22,.018)*e+vec3(1.3,.62,.10)*e*e*e*1.25;c=1.-exp(-c*1.5);return vec4(pow(c,vec3(1./1.5)),1.);}
  return vec4(pow(max(c,0.),vec3(1./2.05)),1.);}
 void main(){vec4 s=vec4(0);for(int i=0;i<4;i++)s+=one(v+(vec2(i%2,i/2)-.5)*px);o=s*.25;}`);
const KN={twig:0,cedar:1,oak:2,split:3,board:4},HL={twig:11,cedar:5.6,oak:4.9,split:5};
const rt=(w,h)=>{const t=[0,1,2].map(i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return x});
 const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);t.forEach((x,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,x,0));gl.drawBuffers([0,1,2].map(i=>gl.COLOR_ATTACHMENT0+i));return{t,f,del(){t.forEach(x=>gl.deleteTexture(x));gl.deleteFramebuffer(f)}}};
function bake(kind,sd,pose,ch,hl,lo,hi,ppr,modes){const w=Math.round((hi[0]-lo[0])*ppr),h=Math.round((hi[1]-lo[1])*ppr),W=Math.round(w*1.6),Hh=Math.round(h*1.6),T=rt(W,Hh);
 gl.viewport(0,0,W,Hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);pg({lo,hi,kind:KN[kind],sd,ch,pose,hl});tri();gl.bindFramebuffer(gl.FRAMEBUFFER,null);c.width=w;c.height=h;gl.viewport(0,0,w,h);
 const im={};for(const m of modes){gl.clear(gl.COLOR_BUFFER_BIT);pl({a:{tex:T.t[0]},b:{tex:T.t[1]},d:{tex:T.t[2]},px:[.5/w,.5/h],mode:m});tri();const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(c,0,0);im[m]=o}T.del();return im}
const got={};
function get(kind,v,pose){const key=kind+v+pose;if(got[key])return got[key];const sd=3.7+v*13.3+KN[kind]*5.1,hl=HL[kind],tw=kind=='twig',ppr=tw?20:42;
 const lo=pose?[-1.45,-1.5]:[-hl-1,tw?-2.4:-1.65],hi=pose?[1.45,2*hl*.25+1.35]:[hl+1,tw?3:1.65],ms=pose?[0,2,3]:[0,1,2,3];
 return got[key]={lo,hi,hl,fresh:bake(kind,sd,pose,0,hl,lo,hi,ppr,ms),char:bake(kind,sd,pose,1,hl,lo,hi,ppr,[...ms,4])}}
// 割り台用の立てた丸太。原点は底の中央、半径1
function post(name){if(got[name])return got[name];const st=name=='stump',v=+name.slice(5)||0,hl=st?.52:1.396,sd=st?9.4:21.7+v*7.9,cs=Math.cos(.3),lo=[-1.35,-hl*cs-.55],hi=[1.35,hl*cs+.55],im=bake('oak',sd,2,0,hl,lo,hi,st?230:115,[0,1,2]);
 return got[name]={lo:[lo[0],lo[1]+hl*cs],hi:[hi[0],hi[1]+hl*cs],im}}
// 言葉を書く板。月明かり・正面の火・下からの火を重ねて、w×hの絵にして返す
function board(o,w,h,v){const key='board'+v,s=got[key]??=bake('board',11.3+v*6.7,3,0,2.1,[-2.2,-1.1],[2.2,1.1],150,[0,2,3]);const put=(i,a,m)=>{o.globalAlpha=a;o.globalCompositeOperation=m;o.drawImage(s[i],0,0,w,h)};o.imageSmoothingQuality='high';put(0,1,'source-over');put(2,.40,'lighter');put(3,.50,'lighter');o.globalAlpha=1;o.globalCompositeOperation='source-over'}
const tmp=document.createElement('canvas'),to=tmp.getContext('2d');
const put=(g,s,i,u,sx)=>{g.imageSmoothingQuality='high';g.drawImage(i,s.lo[0]*u*sx,-s.hi[1]*u,(s.hi[0]-s.lo[0])*u*sx,(s.hi[1]-s.lo[1])*u);g.imageSmoothingQuality='low'};
return{sky:0,get,post,board,warm:[...['twig','cedar','oak','split'].flatMap(k=>[0,1].flatMap(v=>[0,1].map(p=>()=>get(k,v,p)))),()=>post('stump'),()=>post('block0'),()=>post('block1'),()=>post('block2'),...[0,1].map(v=>()=>{const q=document.createElement('canvas');q.width=q.height=4;board(q.getContext('2d'),4,4,v)})],
 // r=半径px, L=長さpx, side=光の向き, c=炭の割合, em=熾火, light=火の強さ
 draw(g,kind,v,deep,r,L,side,c,em,light,fill=0,fall=null){const s=get(kind,v,deep?1:0),sx=deep?1:L/2/r/s.hl,lay=(i,a,add)=>{if(a<.01)return;g.globalAlpha=Math.min(1,a);g.globalCompositeOperation=add?'lighter':'source-over';
   if(!add||!fall||add==2)return put(g,s,i,r,sx);
   const q=fall.D,x0=s.lo[0]*r*sx,y0=-s.hi[1]*r,w=(s.hi[0]-s.lo[0])*r*sx,h=(s.hi[1]-s.lo[1])*r,W=Math.ceil(w*q),H=Math.ceil(h*q);if(tmp.width<W||tmp.height<H){tmp.width=Math.max(tmp.width,W);tmp.height=Math.max(tmp.height,H)}
   to.setTransform(1,0,0,1,0,0);to.globalCompositeOperation='copy';to.imageSmoothingQuality='high';to.drawImage(i,0,0,W,H);to.globalCompositeOperation='destination-in';to.setTransform(q,0,0,q,-x0*q,-y0*q);
   const gr=to.createRadialGradient(fall.x,fall.y,0,fall.x,fall.y,fall.R);for(const[t,k]of[[0,1],[.20,.88],[.40,.46],[.60,.17],[.80,.045],[1,0]])gr.addColorStop(t,`rgba(0,0,0,${k})`);to.fillStyle=gr;to.fillRect(x0-2,y0-2,w+4,h+4);
   g.drawImage(tmp,0,0,W,H,x0,y0,w,h)};
  if(c<.97){lay(s.fresh[0],1);if(this.sky>.02)lay(s.fresh[0],this.sky*(1-c),2);lay(s.fresh[side]||s.fresh[2],light,1)}if(c>.01){lay(s.char[0],c);lay(s.char[side]||s.char[2],light*c,1)}if(fill)lay((c>.5?s.char:s.fresh)[2],fill,1);if(light>1&&c>.5)lay(s.char[side]||s.char[2],(light-1)*c,1);lay(s.char[4],em,2);g.globalAlpha=1;g.globalCompositeOperation='source-over'},
 drawPost(g,name,r,rim,frontL){const s=post(name),a=g.globalAlpha;put(g,s,s.im[0],r,1);g.globalCompositeOperation='lighter';g.globalAlpha=a*rim;put(g,s,s.im[1],r,1);g.globalAlpha=a*frontL;put(g,s,s.im[2],r,1);g.globalAlpha=a;g.globalCompositeOperation='source-over'}}})();
