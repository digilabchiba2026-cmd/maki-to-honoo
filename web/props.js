// 斧・ケトル・ランタンを立体として計算し、一度だけ絵にする。[月明かりの面, 火に照らされた面] の2枚を返す
const Props=(()=>{
const k=glKit(8,8,{preserveDrawingBuffer:true});if(!k)return null;const{gl,prog,tri,c}=k;
const p=prog(`uniform vec2 res,lo,hi;uniform float id,lit;
 float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
 float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r;}
 float smn(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
 mat2 ro(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 float hy(float x){return id<.5?.47-.05*sin(x*1.5)*smoothstep(.2,1.,x):.52-.07*sin(x*1.45)*smoothstep(.2,1.,x);}
 // 斧：原点が刃先の中央、yが上、xが柄の方向
 float handle(vec3 q){float x=clamp(q.x,-.24,3.08),e=smoothstep(2.6,3.08,x);float ry=.088+.012*sin(x*2.+1.)+.028*e*e,rz=.056+.012*e;
  vec2 s=vec2(q.y-hy(x)+.02*e,q.z)/vec2(ry,rz);float d=(length(s)-1.)*rz;
  if(id>.5&&x>1.55&&x<2.72){float w=abs(fract(x*8.5+q.y*2.2)-.5);d-=.013+.007*smoothstep(.5,.12,w);}
  return max(d*.8,abs(q.x-1.42)-1.68);}
 float head(vec3 q){float y=q.y,x=q.x,hw,y0,t;
  if(id<.5){hw=.145+.10*pow(smoothstep(.42,.0,y),1.4);y0=.55*x*x;t=.012+.17*min(max(y-y0,0.),.40);t=min(t,.078)+.022*exp(-pow((y-.47)/.13,2.));}
  else{float b=pow(smoothstep(.50,.10,y),1.35);hw=x>0.?.19+.47*b:.19+.43*b;y0=.34*x*x;t=.010+.155*min(max(y-y0,0.),.42);t=min(t,.074)+.034*exp(-pow((y-.52)/.12,2.));}
  float top=id<.5?.76:.84;float d=max(max(abs(x)-hw,y0-y),y-top);d=max(d,abs(q.z)-t);
  d+=(ns(q.xy*17.+id*5.)-.5)*.008*smoothstep(.12,.3,y-y0);return d*.55;}
 // ケトル・ランタン：y=0が地面、単位は k
 float kettle(vec3 q,out float m){m=3.;float r=length(q.xz),y=q.y;float R=.94*pow(max(1.-pow(abs(y-.42)/.74,2.6),0.),.36);R=mix(R,.98,smoothstep(.3,.0,y)*.35);
  float d=max(r-R,-y)*.62;d=max(d,y-1.02);d=max(d,.02-y);d=smn(d,length(vec2(r-.94,y-.05))-.035,.05);
  float l=length(vec3(q.x,(y-1.0)*2.7,q.z))-.44;l*=.36;l=min(l,length(q-vec3(0,1.21,0))-.085);l=min(l,length(vec2(r-.46,y-1.01))-.025);if(l<d){d=l;m=3.5;}
  float s=smn(cap(q,vec3(.70,.38,0),vec3(1.08,.72,0),.115-.03*smoothstep(.7,1.1,q.x)),cap(q,vec3(1.08,.72,0),vec3(1.30,1.06,0),.075),.08);s=max(s,-cap(q,vec3(1.24,1.0,0),vec3(1.42,1.3,0),.05));if(s<d){d=smn(d,s,.06);}
  vec3 h=q-vec3(0,1.02,0);float a=length(vec2(length(h.xy/vec2(1.,1.12))-.72,h.z))-.032;a=max(a,-h.y+.02);if(a<d){d=a*.85;m=4.;}
  float g=length(vec2(length(h.xy/vec2(1.,1.12))-.72,h.z))-.062;g=max(g,-(h.y-.58));if(g<d){d=g*.85;m=5.;}return d;}
 float lantern(vec3 q,out float m){m=6.;float r=length(q.xz),y=q.y;
  float d=bx(vec2(r,y-.27),vec2(.70,.22))-.07;d=min(d,length(vec2(r-.78,y-.10))-.035);d=min(d,bx(vec2(r,y-.62),vec2(.34,.09))-.03);
  float cp=max(bx(vec2(r-max(0.,(2.86-y)*.62-.10),y-2.52),vec2(.06,.24))-.02,0.)*0.+max(r-(.30+.42*smoothstep(2.86,2.30,y)),abs(y-2.56)-.26);d=min(d,cp*.8-.02);d=min(d,bx(vec2(r,y-2.90),vec2(.24,.05))-.03);
  for(float s=-1.;s<2.;s+=2.){d=min(d,cap(q,vec3(s*.80,.35,0),vec3(s*.80,2.1,0),.045));d=min(d,cap(q,vec3(s*.80,2.1,0),vec3(s*.55,2.38,0),.045));}
  float w=length(vec2(length(q.xy-vec2(0,1.55))-.80,q.z))-.022;vec3 u=q-vec3(0,2.35,0);float hd=length(vec2(length(u.xy/vec2(1.,1.25))-.80,u.z))-.028;hd=max(hd,-u.y);w=min(length(vec2(r-.66,y-1.5))-.02,hd);if(w<d){d=w;m=4.;}
  float g=length(vec3(q.x,(q.y-1.5)*.66,q.z))-.54;if(g<d){d=g*.8;m=7.;}return d;}
 float map(vec3 q,out float m){if(id<1.5){float a=handle(q),b=head(q);m=a<b?1.:2.;return min(a,b);}if(id<2.5)return kettle(q,m);return lantern(q,m);}
 vec3 env(vec3 d,vec3 L){float f=max(dot(d,L),0.);if(lit>.5)return vec3(1.,.45,.14)*(pow(f,5.)*1.7+pow(f,40.)*2.6+.05*max(-d.y+.4,0.));
  return vec3(.085,.10,.145)*(.35+.9*smoothstep(-.3,1.,d.y))+vec3(.5,.56,.7)*pow(max(dot(d,normalize(vec3(-.45,.75,.5))),0.),14.)*.55;}
 vec4 px(vec2 uv){vec2 s=mix(lo,hi,uv);vec3 o=vec3(s,4.),d=vec3(0,0,-1.);float yaw=id<1.5?-.20:id<2.5?.30:.42,pit=id<1.5?-.22:-.24;vec3 pv=id<1.5?vec3(0,.3,0):vec3(0,.9,0);
  o-=pv;o.yz=ro(-pit)*o.yz;d.yz=ro(-pit)*d.yz;o.xz=ro(yaw)*o.xz;d.xz=ro(yaw)*d.xz;o+=pv;
  float t=1.5,m=0.,h=0.;vec3 q;for(int i=0;i<150;i++){q=o+d*t;float e=map(q,m);if(e<.0012){h=1.;break;}t+=e*.85;if(t>7.)break;}if(h<.5)return vec4(0);
  float e=.0022,z;vec3 n=normalize(vec3(map(q+vec3(e,0,0),z)-map(q-vec3(e,0,0),z),map(q+vec3(0,e,0),z)-map(q-vec3(0,e,0),z),map(q+vec3(0,0,e),z)-map(q-vec3(0,0,e),z)));
  float ao=0.,w=.55;for(int i=1;i<6;i++){float r=.035*float(i);ao+=w*(r-map(q+n*r,z));w*=.62;}ao=clamp(1.-ao*7.,.12,1.);
  vec3 L=normalize(id<1.5?vec3(.35,-.42,.85):id<2.5?vec3(.86,.34,.40):vec3(-.84,.34,.42)),al,bn=n;float met=0.,ro1=.5,em=0.;
  if(m<1.5){float g=fb(vec2(q.x*2.2,(q.y-hy(q.x))*34.+fb(vec2(q.x*1.6,q.y*9.))*3.)),pr=ns(vec2(q.x*26.,q.y*160.));
   if(id<.5){al=mix(vec3(.34,.20,.095),vec3(.66,.45,.25),g)*(.86+.28*pr);al*=mix(1.,.62,smoothstep(.45,.75,fb(q.xy*vec2(1.7,6.)+9.)));al*=mix(.55,1.,smoothstep(.12,.42,q.x));}
   else{al=mix(vec3(.075,.030,.016),vec3(.27,.115,.052),g)*(.86+.3*pr);if(q.x>1.55&&q.x<2.72){float s1=fract(q.x*8.5+q.y*2.2);al=mix(vec3(.05,.027,.017),vec3(.20,.105,.058),smoothstep(.02,.2,s1)*smoothstep(1.,.8,s1))*(.65+.7*fb(q.xy*vec2(34.,40.)));}}
   ro1=.42;}
  else if(m<2.5){met=1.;float y0=id<.5?.55*q.x*q.x:.34*q.x*q.x,y=q.y-y0,bev=smoothstep(id<.5?.135:.17,id<.5?.10:.145,y+(ns(vec2(q.x*7.,2.))-.5)*.012);
   float sc=ns(vec2(q.x*150.+q.y*22.,q.y*5.))*.65+ns(vec2(q.x*61.-q.y*9.,q.y*3.))*.35,hm=fb(q.xy*13.);
   if(id<.5){float ru=smoothstep(.50,.72,fb(q.xy*7.+3.)+(hm-.5)*.4)*(1.-bev);al=mix(vec3(.22,.215,.21)*(.6+.8*hm),vec3(.50,.51,.52)*(.62+.6*sc),bev);al=mix(al,vec3(.23,.095,.04)*(.5+hm),ru*.85);met=1.-ru*.9;ro1=mix(.46,.2,bev)+ru*.4;bn=normalize(n+vec3(ns(q.xy*24.)-.5,ns(q.xy*24.+9.)-.5,0.)*.34*(1.-bev));}
   else{vec2 u=q.xy*vec2(5.5,7.);u+=vec2(fb(u*.8),fb(u*.8+7.))*2.6;float wv=.5+.5*sin((u.y*2.3+fb(u)*3.4)*6.);wv=smoothstep(.15,.85,wv);al=mix(vec3(.13,.14,.155),vec3(.46,.48,.51),wv*(.75+.4*hm));al=mix(al,vec3(.60,.615,.63)*(.62+.6*sc),bev*.85);ro1=mix(mix(.42,.27,wv),.16,bev);
    bn=normalize(n+vec3(ns(q.xy*15.)-.5,ns(q.xy*15.+4.)-.5,0.)*.16*(1.-bev));
    float b1=smoothstep(.012,.006,abs(abs(q.y-.735)-.03)),b2=smoothstep(.012,.006,abs(q.y-.375)),zz=smoothstep(.010,.004,abs(q.y-.735-(abs(fract(q.x*8.)-.5)-.25)*.075))*step(abs(q.y-.735),.03);float br=max(max(b1,b2),zz)*step(.4,abs(n.z));if(br>.01){al=mix(al,vec3(.78,.50,.17)*(.7+.5*hm),br);ro1=mix(ro1,.26,br);}}}
  else if(m<3.75){met=.25;float so=smoothstep(.75,.05,q.y+(fb(vec2(atan(q.z,q.x)*3.,q.y*3.))-.5)*.7);al=mix(vec3(.17,.20,.215),vec3(.030,.027,.026),so)*(.75+.5*fb(q.xy*9.));if(m>3.2&&q.y>1.1)al=vec3(.05);ro1=mix(.22,.7,so);float ch=smoothstep(.72,.78,fb(q.xy*vec2(6.,7.)+q.z*4.));al=mix(al,vec3(.10,.055,.035),ch*.7);}
  else if(m<4.5){met=1.;al=vec3(.30,.27,.24);ro1=.35;}
  else if(m<5.5){al=mix(vec3(.16,.075,.032),vec3(.34,.18,.085),fb(vec2(q.x*4.,q.y*22.)));ro1=.4;}
  else if(m<6.5){met=.85;float wr=smoothstep(.50,.76,fb(q.xy*5.+q.z*3.+2.));al=mix(vec3(.50,.23,.085),vec3(.13,.075,.05),wr)*(.75+.5*fb(q.xy*15.));ro1=.30+wr*.35;}
  else{em=1.;}
  if(m>1.5&&m<2.5)bn=normalize(bn+vec3(q.x*.55,(q.y-.35)*.75,0.)*(id<.5?.8:.6));
  vec3 V=-d,col;vec3 R=reflect(d,bn);float nl=max(dot(bn,L),0.),fr=pow(1.-max(dot(bn,V),0.),5.);
  if(em>.5){float cr=length(vec2(q.x,(q.y-1.42)*.62));vec3 fl=vec3(1.,.66,.27)*1.25*exp(-cr*cr*16.)+vec3(1.,.93,.70)*2.6*exp(-pow(length(vec2(q.x*5.2,(q.y-1.34)*2.3)),2.)*5.);fl*=1.-.0*cr;col=lit>.5?env(R,L)*(.03+fr*.6):fl+vec3(.17,.068,.018)+vec3(.30,.12,.03)*pow(1.-max(dot(n,V),0.),2.)+env(R,L)*(.3+fr);}
  else{vec3 f0=mix(vec3(.045),al,met);vec3 F=f0+(1.-f0)*fr*(1.-ro1);vec3 sp=vec3(0);float W=0.;for(int i=0;i<6;i++){float a=float(i)*1.047;vec3 j=vec3(cos(a),sin(a),sin(a*2.+1.))*ro1*.42;sp+=env(normalize(R+j),L);W+=1.;}sp/=W;
   vec3 H=normalize(L+V);float a2=pow(ro1,4.)+.002,nh=max(dot(bn,H),0.),D=a2/(3.14*pow(nh*nh*(a2-1.)+1.,2.));
   if(lit>.5)col=al*(1.-met)*vec3(1.,.42,.13)*nl*1.5+F*(sp*(id<1.5?1.15:1.5)+vec3(1.,.5,.18)*min(D,9.)*nl*.16);
   else{vec3 K=normalize(vec3(-.4,.75,.55));col=al*(1.-met)*(vec3(.13,.145,.19)*(.55+.45*n.y)+vec3(.24,.26,.32)*max(dot(bn,K),0.))+F*sp*2.1;}
   if(id>2.5&&lit<.5){vec3 g=vec3(0,1.5,0)-q;float g2=dot(g,g);col+=(al*.6+F*.5)*vec3(1.,.55,.2)*max(dot(bn,normalize(g)),0.)*.55/(.12+g2);}
   if(lit<.5)col*=id<2.5?.34:.6;col*=ao;}
  return vec4(pow(max(col,0.),vec3(1./2.05)),1.);}
 void main(){vec4 a=vec4(0);for(int i=0;i<4;i++){vec2 j=(vec2(i%2,i/2)-.5)*.5;a+=px(v+j/res);}a*=.25;o=a;}`);
const make=(id,lo,hi,w)=>{const h=Math.round(w*(hi[1]-lo[1])/(hi[0]-lo[0]));return{lo,hi,im:[0,1].map(lit=>{c.width=w;c.height=h;gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);p({res:[w,h],lo,hi,id,lit});tri();const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(c,0,0);return o})}};
const spec={plain:[0,[-.5,-.2],[3.3,1.05],1000],forged:[1,[-.85,-.2],[3.3,1.1],1080],kettle:[2,[-1.25,-.3],[1.7,2.15],420],lantern:[3,[-1.15,-.25],[1.15,3.65],300]},got={};
const get=n=>got[n]??=make(...spec[n]);
// (0,0)を物の原点、unitを1の長さ(px)として描く
return{get,draw(g,n,unit,light){const s=get(n),x=s.lo[0]*unit,y=-s.hi[1]*unit,w=(s.hi[0]-s.lo[0])*unit,h=(s.hi[1]-s.lo[1])*unit,a=g.globalAlpha;g.drawImage(s.im[0],x,y,w,h);g.globalCompositeOperation='lighter';g.globalAlpha=a*Math.min(1,light);g.drawImage(s.im[1],x,y,w,h);g.globalAlpha=a;g.globalCompositeOperation='source-over'}}})();
