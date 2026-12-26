// 炎（流体シミュレーション）と、キャンプ場の風景（火に照らされた面を別に描き、火の強さで明滅させる）
const VS=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const HEAD=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;layout(location=0) out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
`;
function glKit(w,h,opt){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const gl=c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,...opt});if(!gl)return null;
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const prog=fs=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,HEAD+fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const U={};return(set={})=>{gl.useProgram(p);let unit=0;for(const k in set){const l=U[k]??=gl.getUniformLocation(p,k),x=set[k];if(x?.tex){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,x.tex);gl.uniform1i(l,unit++)}else if(Array.isArray(x))gl['uniform'+x.length+'f'](l,...x);else gl.uniform1f(l,x)}}};
 return{c,gl,prog,tri:()=>gl.drawArrays(gl.TRIANGLES,0,3)}}

function makeFire(){
 const NX=112,NY=160,k=glKit(420,600);if(!k)return null;const{gl,prog,tri}=k;
 if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
 const tgt=(w,h)=>{const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);
  for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)==gl.FRAMEBUFFER_COMPLETE;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);return{tex,fb,w,h,ok}};
 const pair=(w,h)=>{let a=tgt(w,h),b=tgt(w,h);return{get r(){return a},get w(){return b},swap(){[a,b]=[b,a]},ok:a.ok}};
 const vel=pair(NX,NY),dye=pair(NX*2,NY*2),prs=pair(NX,NY),tmp=tgt(NX,NY);if(!vel.ok)return null;
 const px=[1/NX,1/NY],AS=NX/NY;
 // 速度の単位は「画面の高さ／秒」
 const P={
 adv:prog(`uniform sampler2D u,q;uniform float dt,as,k,decay;void main(){vec2 p=v-dt*texture(u,v).xy/vec2(as,1.);vec4 c=texture(q,p);if(p.x<0.||p.x>1.||p.y<0.)c*=0.;o=c*decay;o.x=k>0.?max(0.,c.x-k*dt):o.x;}`),
 src:prog(`uniform sampler2D q;uniform float t,h,as,amt,wid;uniform vec4 c0,c1,c2;
  float one(vec2 p,vec4 k){if(k.z<.01)return 0.;float w=(.06+.095*min(h,1.1))*wid*k.y;float x=(p.x-k.x)/w;
  float bed=.085-.02*x*x;float m=exp(-x*x*1.3)*smoothstep(.034,.0,abs(p.y-bed));
  float n=ns(vec2(p.x*22.+3.,t*2.3))*.6+ns(vec2(p.x*49.,t*4.7+9.))*.4;n=mix(.60+.16*sin(t*5.)*ns(vec2(t*3.,1.)),n,smoothstep(.15,.75,k.w));
  return smoothstep(.27,.47,n*(.7+.5*exp(-x*x)))*m*amt*k.z;}
  void main(){vec4 c=texture(q,v);vec2 p=vec2((v.x-.5)*as,v.y);float s=max(one(p,c0),max(one(p,c1),one(p,c2)));c.x=max(c.x,s);c.y=max(c.y,s);o=c;}`),
 curl:prog(`uniform sampler2D u;uniform vec2 px;void main(){float a=texture(u,v+vec2(px.x,0)).y-texture(u,v-vec2(px.x,0)).y-texture(u,v+vec2(0,px.y)).x+texture(u,v-vec2(0,px.y)).x;o=vec4(a*.5,0,0,1);}`),
 force:prog(`uniform sampler2D u,q,c;uniform vec2 px;uniform float dt,t,as,gust,h,ny,wid;uniform vec4 c0,c1,c2;
  float pull(float X,vec4 k){return k.z<.01?9.:X-k.x;}void main(){vec2 a=texture(u,v).xy;vec4 d=texture(q,v);
  float C=texture(c,v).x;vec2 g=vec2(abs(texture(c,v+vec2(px.x,0)).x)-abs(texture(c,v-vec2(px.x,0)).x),abs(texture(c,v+vec2(0,px.y)).x)-abs(texture(c,v-vec2(0,px.y)).x));
  g/=length(g)+1e-4;a+=vec2(g.y,-g.x)*C*9.*dt;
  a.y+=(d.y*2.5+gust*d.x*2.)*dt;
  float hot=smoothstep(0.,.3,d.y);
  a.x+=((ns(vec2(v.x*7.,v.y*7.-t*1.9))-.5)*3.4+(ns(vec2(v.x*19.+5.,v.y*17.-t*3.6))-.5)*5.2)*hot*dt;a.y+=(ns(vec2(v.x*15.+9.,v.y*13.-t*3.))-.5)*2.6*hot*dt;a.x+=0.+(ns(vec2(t*.31,4.))-.5)*.5*v.y*dt;
  float X=(v.x-.5)*as,cx=pull(X,c0),k1=pull(X,c1),k2=pull(X,c2);if(abs(k1)<abs(cx))cx=k1;if(abs(k2)<abs(cx))cx=k2;if(cx>8.)cx=X;
  a.x-=cx*1.6*dt*smoothstep(.35,.0,v.y);
  float pl=exp(-cx*cx/((.018+.03*v.y)*wid*wid));a.x*=1.-dt*4.2;a.y+=(pl*(.34+.75*v.y)*(.35+.65*h)-a.y)*dt*1.9;a.y=max(a.y,-.12);
  a*=1.-dt*(.2+3.*smoothstep(.8,1.,v.y));float e=smoothstep(0.,.06,v.x)*smoothstep(1.,.94,v.x);o=vec4(a*mix(.9,1.,e),0,1);}`),
 div:prog(`uniform sampler2D u,q;uniform vec2 px;uniform float ny;void main(){float d=(texture(u,v+vec2(px.x,0)).x-texture(u,v-vec2(px.x,0)).x+texture(u,v+vec2(0,px.y)).y-texture(u,v-vec2(0,px.y)).y)*.5;
  float r=texture(q,v).x;o=vec4(d-.9*smoothstep(.8,1.,r)/ny,0,0,1);}`),
 jac:prog(`uniform sampler2D p,d;uniform vec2 px;void main(){o=vec4((texture(p,v+vec2(px.x,0)).x+texture(p,v-vec2(px.x,0)).x+texture(p,v+vec2(0,px.y)).x+texture(p,v-vec2(0,px.y)).x-texture(d,v).x)*.25,0,0,1);if(v.y>1.-px.y)o.x=0.;}`),
 sub:prog(`uniform sampler2D p,u;uniform vec2 px;void main(){vec2 g=vec2(texture(p,v+vec2(px.x,0)).x-texture(p,v-vec2(px.x,0)).x,texture(p,v+vec2(0,px.y)).x-texture(p,v-vec2(0,px.y)).x);o=vec4(texture(u,v).xy-g*.5,0,1);if(v.y<px.y)o.y=0.;}`),
 show:prog(`uniform sampler2D q;uniform float t,k,tint,as;uniform vec4 c0,c1,c2;
  float Y(vec2 p){return texture(q,p).x;}
  vec3 lay(vec2 p,float g){float y=Y(p);vec2 e=vec2(.0045,.0032);
   float ed=abs(Y(p+vec2(e.x,0))-Y(p-vec2(e.x,0)))+abs(Y(p+vec2(0,e.y))-Y(p-vec2(0,e.y)));
   float a=smoothstep(.02,.3,y),body=a*(.34+1.5*y*(1.-.55*y))+ed*1.5*a;
   vec3 hot=mix(vec3(1.5,.24,.025),vec3(2.1,.92,.2),smoothstep(.1,.62,y));
   vec3 c=hot*body*g;c+=vec3(.05,.12,.5)*smoothstep(.82,1.,y)*.35*g;return c;}
  void main(){vec2 w=vec2(ns(v*vec2(17.,13.)-vec2(0,t*2.6))-.5,ns(v*vec2(15.,12.)+vec2(5.,-t*2.2))-.5)*.013;
   vec2 p=v+w*smoothstep(.08,.3,v.y);
   float pv=.5e-4,b=1e-4,gw=1e-4;vec4 K[3];K[0]=c0;K[1]=c1;K[2]=c2;for(int i=0;i<3;i++){float e=.5+K[i].x/as,q=e-p.x,w=K[i].z>.01?exp(-q*q*28.):0.;pv+=e*w;b+=w;gw+=w*K[i].w;}pv/=b;gw/=b;gw=mix(.06,1.,gw);
   vec3 c=lay(p,1.);c+=lay(vec2(pv+(p.x-pv-.035*gw)*1.25,.085+(p.y-.085)*1.22),.6);
   c+=lay(vec2(pv+(p.x-pv+.045*gw)*1.4,.085+(p.y-.085)*1.5),.55);
   if(tint>0.){float s=dot(c,vec3(.4,.45,.15)),n=ns(v*vec2(6.,4.)-vec2(0,t*.8));vec3 z=mix(vec3(.12,.85,.5),vec3(.25,.35,1.5),smoothstep(.3,.7,n))*s*1.7;c=mix(c,z,tint*smoothstep(.1,.38,v.y)*.85+tint*.12);}
   c*=k*smoothstep(1.,.86,v.y)*smoothstep(0.,.06,v.x)*smoothstep(1.,.94,v.x);
   c=1.-exp(-c*1.35);float al=max(c.r,max(c.g,c.b));o=vec4(c,al*.55);}`)};
 const to=(d,go)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,d?d.fb:null);gl.viewport(0,0,d?d.w:k.c.width,d?d.h:k.c.height);go();tri()};
 let t=0,acc=0;
 let C={c0:[0,1,1,0],c1:[0,1,0,0],c2:[0,1,0,0]};
 const sub=(dt,h,gust,wid)=>{t+=dt;const life=.30+.60*Math.min(1.4,h);
  to(vel.w,()=>P.adv({u:vel.r,q:vel.r,dt,as:AS,k:0,decay:1}));vel.swap();
  to(tmp,()=>P.curl({u:vel.r,px}));
  to(vel.w,()=>P.force({u:vel.r,q:dye.r,c:tmp,px,dt,t,as:AS,gust,h,ny:NY,wid,...C}));vel.swap();
  to(tmp,()=>P.div({u:vel.r,q:dye.r,px,ny:NY}));
  for(let i=0;i<18;i++){to(prs.w,()=>P.jac({p:prs.r,d:tmp,px}));prs.swap()}
  to(vel.w,()=>P.sub({p:prs.r,u:vel.r,px}));vel.swap();
  to(dye.w,()=>P.adv({u:vel.r,q:dye.r,dt,as:AS,k:1/life,decay:Math.exp(-dt*1.5)}));dye.swap();
  to(dye.w,()=>P.src({...C,q:dye.r,t,h,wid,as:AS,amt:Math.min(1,Math.max(0,h*9-.35))}));dye.swap()};
 const k0=k.c;return{c:k0,step(dt,h,gust,tint,wid=1,at=[[0,1,1]]){for(let i=0;i<3;i++){const a=at[i]||[0,1,0];C['c'+i]=[a[0]/1.7,a[1],a[2],a[3]??1]}acc=Math.min(acc+dt,.05);let n=0;while(acc>=1/62&&n++<2){sub(1/60,h,gust,wid);acc-=1/60}
  gl.clearColor(0,0,0,0);to(null,()=>P.show({...C,as:AS,q:dye.r,t,k:Math.min(1.15,.75+h*.4),tint}));this.tint=tint},low(k){gl.clearColor(0,0,0,0);to(null,()=>P.show({...C,as:AS,q:dye.r,t,k,tint:this.tint||0}));return k0}}}

// ---- 風景：loc 0=森 1=湖畔 2=雪原。lit=0で月明かり、lit=1で火の光だけ
function makeScene(){
 const k=glKit(8,8,{preserveDrawingBuffer:true});if(!k)return null;const{gl,prog,tri,c}=k;
 const p=prog(`uniform vec2 res,org;uniform float S,loc,lit,day,dusk,side,star,ml,shf;uniform vec4 moon;
 const vec3 L=vec3(0.,.3,0.);
 float gh(vec2 q){float r=length(q);float n=fb(q*3.1)*.05+ns(q*21.)*.008+ns(q*47.)*.004;
  if(loc>.5&&loc<1.5){vec2 c=q*17.;vec2 i=floor(c),f=fract(c)-.5;n+=.018*smoothstep(.5,.1,length(f-(vec2(h1(i),h1(i+7.))-.5)*.4))*h1(i+3.);}
  if(loc>1.5)n=fb(q*1.7)*.11+ns(q*30.)*.003+.05*smoothstep(.5,.8,r);
  n*=smoothstep(.12,.6,r);return n-.05*smoothstep(.42,.2,r);}
 float stone1(vec3 q,float id){const float s=6.28318/13.;id=mod(id+13.,13.);float ca=(id+.5+(h1(vec2(id,2.))-.5)*.25)*s;float sz=.8+.45*h1(vec2(id,5.));
  float R=.43+.025*(h1(vec2(id,9.))-.5);vec3 l=q-vec3(cos(ca)*R,.028*sz,sin(ca)*R);l.xz=mat2(cos(ca),-sin(ca),sin(ca),cos(ca))*l.xz;
  l/=vec3(.075,.06,.098)*sz;vec3 al=abs(l);float d=mix(length(l),max(al.x,max(al.y,al.z))*1.06,.34)-1.;
  d+=(fb(l.xy*1.7+id*3.)+fb(l.zy*1.9+id)-.95)*.24+(ns(l.xz*9.+id)-.5)*.05;return d*.045;}
 float stones(vec3 q,out float id){float r=length(q.xz);id=0.;if(abs(r-.43)>.17||q.y>.17)return max(abs(r-.43)-.13,q.y-.13);
  float k=floor(atan(q.z,q.x)/(6.28318/13.)),b=9.;for(float j=-1.;j<=1.;j++){float d=stone1(q,k+j);if(d<b){b=d;id=mod(k+j+13.,13.);}}return b;}
 float map(vec3 q,out float m){float id;float g=q.y-gh(q.xz),s=stones(q,id);m=s<g?1.+fract(id*.37+.5):0.;return min(g,s);}
 vec3 sky(vec3 d){float y=d.y;vec3 c;
  if(loc<.5)c=mix(vec3(.022,.026,.040),vec3(.005,.007,.016),smoothstep(0.,.45,y));
  else if(loc<1.5)c=mix(vec3(.040,.050,.085),vec3(.006,.010,.028),smoothstep(-.02,.5,y));
  else c=mix(vec3(.042,.056,.092),vec3(.007,.012,.030),smoothstep(0.,.5,y));
  c=mix(c*ml,mix(vec3(.46,.54,.60),vec3(.13,.24,.40),smoothstep(0.,.42,y)),day);
  float gx=.55+.45*clamp(d.x/d.z*side*3.,-1.,1.),yy=max(y,0.);c+=dusk*(vec3(.78,.250,.060)*exp(-yy*9.)+vec3(.20,.075,.110)*exp(-yy*3.2))*gx;
  vec2 q=(d.xy/d.z-vec2(shf,0.))*95.;vec2 i=floor(q);float s=h1(i);if(s>.965&&y>.02){float r=length(fract(q)-.5-(vec2(h1(i+3.),h1(i+8.))-.5)*.6);c+=vec3(.95,.95,1.)*smoothstep(.17,.0,r)*pow(h1(i+1.),3.)*.9*star;}
  if(moon.w>.001){vec2 mo=(d.xy/d.z-moon.xy);float r=length(mo),il=.5-.5*cos(moon.z);vec2 u=mo/.0225;float an=(moon.x>0.?-1.:1.)*min(abs(moon.x)*2.2,.6);u=mat2(cos(an),sin(an),-sin(an),cos(an))*u;
   float z=sqrt(max(0.,1.-dot(u,u))),lt=smoothstep(-.06,.22,u.x*sin(moon.z)-z*cos(moon.z)),ds=smoothstep(.0235,.0215,r);
   c+=moon.w*(vec3(1.,.95,.82)*ds*(lt*(.75+.3*fb(mo*70.+9.))*mix(1.,.34,day)+.012*(1.-day))+(vec3(.35,.37,.42)*exp(-r*16.)*.34+vec3(.2,.22,.3)*exp(-r*5.)*.16)*il*(1.-day*.9));}
  if(loc>.5){float x=d.x/d.z;for(int j=0;j<3;j++){float J=float(j);float hh=(loc<1.5?.075:.125)-.03*J+(fb(vec2(x*(2.6+J)+J*7.+loc*3.,1.))-.5)*(loc<1.5?.13:.22);float Yy=y/d.z;
    if(Yy<hh){vec3 mc=mix(mix(vec3(.024,.031,.052),vec3(.005,.007,.012),J/2.)*ml,mix(vec3(.23,.30,.35),vec3(.060,.090,.085),J/2.),day);if(loc>1.5){float r=fb(vec2(x*26.+J,Yy*30.));mc=mix(mix(vec3(.075,.095,.145),vec3(.50,.56,.62),day),mix(vec3(.022,.030,.052),vec3(.16,.20,.25),day),smoothstep(.35,.6,r+(hh-Yy)*1.2))*(1.-J*.2);}c=mix(mc,c,smoothstep(-.0015,.0015,Yy-hh)*.5);}}}
  return c;}
 float tree(vec2 q,float w,float sd,float off,float clr,out float sn,out float bx){float ci=floor(q.x/w),b=0.;sn=0.;bx=0.;for(float j=-1.;j<=1.;j++){float i=ci+j,r=h1(vec2(i,sd)),r2=h1(vec2(i+31.,sd));float cx=(i+.5+(r-.5)*.8)*w,h=w*(1.9+2.1*r2)*(loc>1.5?.60:1.);float x=q.x-cx,y=q.y/h;if(abs(cx-off)<clr)continue;if(y>1.||y<-.1)continue;
   float si=x<0.?3.:8.;float fr=(y+abs(x)/h*.75)*(24.+9.*r)+ns(vec2(q.y*7./w,i+x*5./w))*1.2;float tier=1.-abs(fract(fr)*1.25-.35);float hw=pow(1.-y,.85)*h*.165*(.62+.42*tier)+.003;hw*=.7+.62*fb(vec2(si+x*9./w+sd,q.y*17./w+i));hw*=.88+.3*ns(vec2(si,q.y*75./w));hw*=smoothstep(.02,.12,y);hw=max(hw,h*.012*(1.-y));
   float m=smoothstep(hw,hw*.72-.004,abs(x));if(m>b){b=m;sn=smoothstep(.34,.74,fb(q*vec2(15.,34.)/w+i)*.8+tier*.2);bx=-x/max(hw,.01);}}return b;}
 void main(){vec2 s=(vec2(v.x*res.x-org.x,v.y*res.y-org.y))/S;
  const float ch=.52,cd=2.3;vec3 ro=vec3(0,ch,-cd),rd=normalize(vec3(s.x,s.y-ch,cd));
  float t=.25,m=0.,hit=0.;vec3 q;for(int i=0;i<120;i++){q=ro+rd*t;float d=map(q,m);if(d<.0006*t){hit=1.;break;}t+=d*.72;if(t>26.)break;}
  if(rd.y>=0.)hit=0.;else if(hit<.5){t=-ro.y/rd.y;q=ro+rd*t;m=0.;hit=1.;}vec3 col=lit>.5?vec3(0):sky(rd);
  float shore=1.55+.22*sin(q.x*1.3)+.1*fb(q.xz*3.);
  if(loc>.5&&loc<1.5&&rd.y<0.){float tw=(-.015-ro.y)/rd.y;vec3 w=ro+rd*tw;shore=1.55+.22*sin(w.x*1.3)+.1*fb(w.xz*3.);if(w.z>shore||hit<.5){hit=0.;t=1e3;
    vec3 n=normalize(vec3((fb(w.xz*vec2(3.,9.))-.5)*.05,1.,(fb(w.xz*vec2(2.,11.)+4.)-.5)*.10));vec3 r=reflect(rd,n);r.y=abs(r.y);col=lit>.5?vec3(1.,.42,.12)*.014*smoothstep(shore+1.2,shore,w.z):sky(r)*vec3(.62,.7,.78);
    float fo=smoothstep(.09,.0,abs(w.z-shore-.05-.06*ns(w.xz*9.)))*(.25+.75*ns(w.xz*vec2(14.,30.)));col+=lit>.5?vec3(.16,.08,.03)*fo:mix(vec3(.03,.036,.05),vec3(.30,.33,.34),day)*fo;}}
  if(hit>.5){float e=.0025+.0008*t,mm;vec3 n=normalize(vec3(map(q+vec3(e,0,0),mm)-map(q-vec3(e,0,0),mm),map(q+vec3(0,e,0),mm)-map(q-vec3(0,e,0),mm),map(q+vec3(0,0,e),mm)-map(q-vec3(0,0,e),mm)));
   float r=length(q.xz);vec3 al;float tx=fb(q.xz*13.),fn=ns(q.xz*90.);
   if(m>.5){float g=fb(q.xy*16.+m*20.)*.6+fb(q.zy*31.)*.5;al=mix(vec3(.17,.155,.145),vec3(.36,.33,.31),g)*(.7+.6*fract(m*7.));al*=mix(.38,1.,smoothstep(.36,.46,r));if(loc>1.5)al=mix(al,vec3(.8),smoothstep(.72,.93,n.y+(tx-.5)*.3)*smoothstep(.40,.47,r));}
   else{if(loc<.5){al=mix(vec3(.13,.085,.055),vec3(.27,.18,.11),tx);vec2 lf=q.xz*24.;vec2 i=floor(lf);float hh=h1(i);if(hh>.62){float a=hh*40.;vec2 f=fract(lf)-.5;f=mat2(cos(a),-sin(a),sin(a),cos(a))*f;float l=smoothstep(.42,.32,length(f*vec2(1.,2.3)));al=mix(al,mix(vec3(.38,.2,.08),vec3(.2,.13,.07),h1(i+4.)),l*.85);}}
    else if(loc<1.5)al=mix(vec3(.17,.16,.15),vec3(.38,.35,.31),h1(floor(q.xz*17.))*.6+tx*.5);
    else al=mix(vec3(.80,.84,.90),vec3(.16,.115,.08)*(.6+tx),smoothstep(.62+tx*.2,.5+tx*.16,r));
    al*=.8+.4*fn;float ash=smoothstep(.40,.27,r+tx*.1);al=mix(al,vec3(.14,.13,.125)*(.35+1.1*fb(q.xz*26.)),ash);}
   if(lit>.5){vec3 l=L-q;float d2=dot(l,l),d=sqrt(d2);l/=d;float sh=1.,st=.02;for(int i=0;i<26;i++){float x=map(q+n*.004+l*st,mm);sh=min(sh,9.*x/st+.12);st+=clamp(x,.012,.06);if(st>d*.8||sh<.05)break;}
     sh=clamp(sh,.05,1.);float di=max(dot(n,l),0.)*.85+.15*max(n.y,0.);col=al*vec3(1.,.41,.115)*di*sh*(loc>1.5?.22:.46)/(.11+d2*1.7);col*=smoothstep(6.,.9,r);}
   else{vec3 md=normalize(loc<1.5?vec3(-.4,.6,.7):vec3(.5,.6,.5));float di=max(dot(n,md),0.);vec3 am=loc<.5?vec3(.03,.036,.054):loc<1.5?vec3(.062,.075,.115):vec3(.052,.066,.105);am=mix(am*ml,vec3(.40,.44,.47)*(loc>1.5?.62:1.),day)+dusk*vec3(.055,.030,.030);col=al*am*(.45+1.5*di);float fog=1.-exp(-max(0.,t-3.)*.09);col=mix(col,(loc<.5?mix(vec3(.016,.018,.024)*ml,vec3(.17,.21,.21),day)+dusk*vec3(.05,.022,.016):sky(vec3(rd.x,.03,rd.z))*.6),fog);}}
  if(loc<.5||loc>1.5)for(int j=0;j<6;j++){float J=float(j);float z=loc<.5?13.-J*1.95:15.-J*2.1;float tt=(z-ro.z)/rd.z;vec3 w=ro+rd*tt;if(tt<t||hit<.5||w.y>-.02){if(hit>.5&&tt>t)continue;float sn,bx;
     vec2 u=vec2(w.x+J*3.3+loc*5.,w.y+.05);float b=tree(u,loc<.5?1.35:1.7,J+3.+loc,J*3.3+loc*5.,loc<.5&&j>3?z*.42+.35:0.,sn,bx);
     float dz=length(vec3(w.x,w.y-.3,z));vec3 tc;float tx=fb(u*vec2(16.,22.));
     if(lit>.5)tc=vec3(1.,.40,.12)*(loc<.5?vec3(.5,.62,.4):vec3(.7))*(.35+tx)*sn*1.0/(dz*dz)*smoothstep(3.4,.2,w.y);
     else{tc=(mix(mix(vec3(.020,.024,.037),vec3(.0035,.0045,.007),J/5.)*ml,mix(vec3(.17,.22,.22),vec3(.022,.036,.024),J/5.),day)+dusk*vec3(.035,.016,.014)*(1.-J/6.))*(.7+.6*tx*sn);if(loc>1.5)tc=mix(tc*1.3,mix(vec3(.060,.076,.118)*ml,vec3(.42,.47,.52),day)*(.5+.4*J/5.),sn*smoothstep(.3,.62,tx+.18)*(.6+.4*bx));}
     col=mix(col,tc,b);}}
  col=pow(max(col,0.),vec3(1./2.05));col+=(h1(v*res+lit)-.5)/160.*(lit>.5?step(.01,col.r):1.);o=vec4(col,1.);}`);
 let job=null;
 const size=(w,h,D)=>{const f=Math.min(D,Math.sqrt(1.3e6/(w*h)));c.width=w*f;c.height=h*f;gl.viewport(0,0,c.width,c.height);return f};
 const shot=(lit,f,w,h,X,Y,S,loc,k)=>{const m=Sky.xy(k,w,X,Y,S);p({res:[c.width,c.height],org:[X*f,(h-Y)*f],S:S*f,loc,lit,day:k.day,dusk:k.dusk,side:k.side,star:k.star,ml:k.ml,shf:(k.hour-12)*.03,moon:[m[0],m[1],k.ph*6.28318,k.up]});tri()};
 const copy=()=>{const o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);return o};
 const sc=(w,h,D,X,Y,S,loc,k)=>{job=null;gl.disable(gl.SCISSOR_TEST);const f=size(w,h,D);return[0,1].map(lit=>{shot(lit,f,w,h,X,Y,S,loc,k);return copy()})};
 // 空が変わったときの描き直し。炎が引っかからないよう、細い帯に分けて少しずつ描く
 sc.start=(w,h,D,X,Y,S,loc,k)=>{const f=size(w,h,D);job={i:0,n:40,a:[0,f,w,h,X,Y,S,loc,k]}};
 sc.busy=()=>!!job;
 sc.tick=()=>{if(!job)return null;const H=c.height,y0=Math.floor(H*job.i/job.n),y1=Math.floor(H*(job.i+1)/job.n);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,y0,c.width,y1-y0);shot(...job.a);gl.disable(gl.SCISSOR_TEST);if(++job.i<job.n)return null;job=null;return copy()};
 return sc}
